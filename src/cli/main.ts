/**
 * Verb-first dispatcher for the UPT CLI — `upt <command> [args...]`.
 *
 * Owns: top-level `help`/`version` handling, the no-args demo, unknown-verb
 * exit-2 contract, and per-command dispatch (parse -> run -> map thrown
 * UsageError/CliError to the documented exit codes). Individual commands are
 * plain data (see `command.ts`) registered via `registerCommand`; this file
 * never special-cases a command by name, so later tasks add commands without
 * touching `runCli`'s body.
 *
 * `main.ts` is the one place that imports the real `cli-api.js` barrel and
 * wires `out`/`err`/`write` to real stdio — every `Command.run` receives
 * those as an injected `CommandCtx`, never reaching for `process.*` itself,
 * which is what makes commands testable in-process against `dist/cli/*.js`.
 */

import { UsageError, CliError } from './errors.js';
import { optionTokens, parseArgs } from './args.js';
import { packageVersion } from './version.js';
import { glossaryText } from './statuses.js';
import { listCommandNames, resolveCommand, type Command, type CommandCtx } from './command.js';
import { GLOBAL_FLAGS } from './flag-help.js';
import { renderTopLevelHelp } from './top-level-help.js';
import type { Io } from './record.js';

// Lazy module loads. `upt version` must return without importing any of these:
// `cli-api.js` and the command barrel pull `mathts-functions` (~380 ms of eager
// typed-function dispatch build) and `record.js` pulls `record-tables.js`
// (~507 ms) through the same dependency, which is most of the old ~650 ms
// cold-start wall clock. `ensureCommands` caches the barrel's import promise,
// so overlapping callers share one in-flight load (a boolean set before the
// import resolved left a second caller on an empty registry) and a rejection
// is not cached (a failed load is retried). A fulfilled promise is still a
// once-per-process registration, so `clearRegistryForTest()` in tests still
// leaves the registry empty afterwards.
let commandsPromise: Promise<void> | undefined;

/** The `cli-api.js` barrel, typed by the dynamic import itself (no static or
 * type-only import statement, so no reader can mistake it for an eager load). */
type CliApiModule = Awaited<ReturnType<typeof loadApi>>;
let api: CliApiModule | undefined;

async function loadApi(): Promise<typeof import('../cli-api.js')> {
  if (api === undefined) api = await import('../cli-api.js');
  return api;
}

async function ensureCommands(): Promise<void> {
  commandsPromise ??= import('./commands/index.js').then(() => undefined);
  try {
    await commandsPromise;
  } catch (e) {
    commandsPromise = undefined;
    throw e;
  }
}

// `Io` is the writer surface `runCli` needs. In production these wrap
// `process.stdout`/`process.stderr` with exact `console.log`/`console.error`
// semantics; tests pass a capturing stand-in as the optional second argument.

function stdoutLine(line?: string): void {
  process.stdout.write((line ?? '') + '\n');
}

function stderrLine(line?: string): void {
  process.stderr.write((line ?? '') + '\n');
}

function stdoutRaw(s: string): void {
  process.stdout.write(s);
}

const defaultIo: Io = { out: stdoutLine, err: stderrLine, write: stdoutRaw };

/** EX_SOFTWARE (sysexits.h): the exit code of a defect, an error `runCli` did not map. */
const EX_SOFTWARE = 70;

/**
 * The last-resort handler `bin/upt.mjs` calls when `runCli` rethrows: a defect, since every
 * usage error and value refusal was mapped to an exit code inside `runCli`. Prints one line,
 * `upt: internal error: <message>` (the message, not the stack), and returns 70 (EX_SOFTWARE).
 * A thrown value that is not an Error, or an Error with no message, prints as its string.
 */
export function reportInternalError(error: unknown, io: Pick<Io, 'err'> = defaultIo): number {
  const message = error instanceof Error && error.message !== '' ? error.message : String(error);
  io.err(`upt: internal error: ${message}`);
  return EX_SOFTWARE;
}

/** The help of one command: its static block, then the live lines of its `helpNote`, if it has one. */
async function helpOf(command: Command): Promise<string> {
  return command.helpNote === undefined ? command.help : `${command.help}\n\n${await command.helpNote()}`;
}

const unknownCommandMessage = (name: string): string => `Unknown command '${name}'. See \`upt help\`.`;

const GLOBAL_FILE_OPTION = /^--(record|replay|show-record)(?:=(.*))?$/;

/**
 * Verb-first CLI entry point. `argv` is the command + its arguments (NOT
 * `process.argv` — callers slice off the node/script prefix themselves, as
 * `bin/upt.mjs` did with `process.argv.slice(2)`).
 *
 * Leading `--record=FILE` / `--replay=FILE` / `--show-record=FILE` / `--json`
 * are global options. `--json` is moved onto the command so the command's
 * own flag spec parses it. `upt <command> --help` prints that command.
 */
const NO_JSON_VERBS = new Set(['help', '--help', '-h', 'version', '--version', '-v']);

/** Run one `upt` invocation and return its exit code. */
export async function runCli(argv: string[], io: Io = defaultIo): Promise<number> {
  const files: Partial<Record<'record' | 'replay' | 'show-record', string>> = {};
  let json = false;
  let i = 0;
  try {
    for (; i < argv.length; i++) {
      const m = GLOBAL_FILE_OPTION.exec(argv[i]);
      if (m) {
        const name = m[1] as keyof typeof files;
        if (!m[2]) throw new UsageError(`upt: '--${name}' requires '--${name}=FILE'`);
        if (files[name] !== undefined) throw new UsageError(`upt: '--${name}' given more than once`);
        files[name] = m[2];
      } else if (argv[i] === '--json') {
        if (json) throw new UsageError(`upt: '--json' given more than once`);
        json = true;
      } else {
        break;
      }
    }
    let rest = argv.slice(i);
    if (json && (files.replay !== undefined || files['show-record'] !== undefined)) {
      // `--replay` / `--show-record` consume --json themselves and take no command.
    } else if (json) {
      if (rest.length === 0) throw new UsageError(`upt: '--json' requires a command`);
      const verb = rest[0]!;
      if (NO_JSON_VERBS.has(verb)) throw new UsageError(`upt: '${verb}' does not take --json`);
      rest = [verb, '--json', ...rest.slice(1)];
    }
    if (i === 0 && !json) return await dispatch(argv, io);
    if (Object.keys(files).length > 1) {
      throw new UsageError('upt: use one of --record, --replay and --show-record at a time');
    }
    if (files.record !== undefined) {
      // `recordInvocation` parses the argv against the command registry before
      // it dispatches, so the barrel must be loaded here, not inside dispatch.
      await ensureCommands();
      const { recordInvocation } = await import('./record.js');
      return await recordInvocation(files.record, rest, dispatch, io, await loadApi());
    }
    if (files.replay !== undefined || files['show-record'] !== undefined) {
      if (rest.length > 0) {
        throw new UsageError(`upt: '--${files.replay !== undefined ? 'replay' : 'show-record'}' takes no command (got '${rest[0]}')`);
      }
      const record = await import('./record.js');
      if (files.replay !== undefined) {
        await ensureCommands();
        return await record.replayRecord(files.replay, json, dispatch, io, await loadApi());
      }
      return record.showRecord(files['show-record']!, json, io);
    }
    return await dispatch(rest, io);
  } catch (e) {
    if (e instanceof UsageError) {
      io.err(e.message);
      return 2;
    }
    if (e instanceof CliError) {
      io.err(e.message);
      return 1;
    }
    throw e;
  }
}

async function dispatch(argv: string[], io: Io): Promise<number> {
  const { out, err, write } = io;

  try {
    const [cmd, ...rest] = argv;

    if (cmd === 'version' || cmd === '--version' || cmd === '-v') {
      // Fast path: `upt version` prints the version without loading the heavy
      // module graph (see the lazy-load comment at the top of this file). The
      // argument refusal keeps its exit-2 contract on the fast path too.
      if (rest.length > 0) throw new UsageError('upt version takes no arguments');
      out(packageVersion());
      return 0;
    }

    // Everything else needs the registered commands; only the paths that
    // EXECUTE a command need the real api barrel. `help`, `--help`, `-h`,
    // `help <cmd>` and `<cmd> --help` return without it (S3: `upt help` must
    // not load the MathTS function library), so `loadApi()` is called at each
    // point of use below, not here.
    await ensureCommands();

    if (cmd === undefined) {
      const api = await loadApi();
      // Byte-identical to bin/upt.mjs's `case undefined` (lines 861-865): a
      // banner line, then dispatch to the registered `explain` + `priority`
      // commands with their historical demo arguments.
      out('upt — bridge-inference CLI. Demo (run `upt help` for usage):');

      const explainCmd = resolveCommand('explain');
      if (!explainCmd) {
        throw new CliError("upt: the demo needs the 'explain' command, which is not registered yet");
      }
      const explainArgs = parseArgs('explain', ['hawking-temperature', 'mass=1.989e30'], explainCmd.flags, explainCmd.positionals);
      const explainCtx: CommandCtx = { args: explainArgs, api, out, err, write };
      const explainStatus = await explainCmd.run(explainCtx);
      if (explainStatus !== 0) return explainStatus;

      const priorityCmd = resolveCommand('priority');
      if (!priorityCmd) {
        throw new CliError("upt: the demo needs the 'priority' command, which is not registered yet");
      }
      const priorityArgs = parseArgs('priority', [], priorityCmd.flags, priorityCmd.positionals);
      const priorityCtx: CommandCtx = { args: priorityArgs, api, out, err, write };
      return await priorityCmd.run(priorityCtx);
    }

    if (cmd === 'help' || cmd === '--help' || cmd === '-h') {
      if (rest.length > 1) throw new UsageError('upt help takes at most one command name');
      // `upt help -h` and `upt help --help` ask for the command list, as `upt help` does.
      const target = rest[0] === '--help' || rest[0] === '-h' ? undefined : rest[0];
      if (target === 'units') {
        out((await loadApi()).unitHelpText());
        return 0;
      }
      if (target === 'statuses') {
        out(glossaryText());
        return 0;
      }
      if (target !== undefined) {
        const command = resolveCommand(target);
        if (!command) throw new UsageError(unknownCommandMessage(target));
        out(await helpOf(command));
        return 0;
      }
      const commands: Command[] = [];
      for (const name of listCommandNames()) {
        const command = resolveCommand(name);
        if (command !== undefined) commands.push(command);
      }
      out(renderTopLevelHelp(commands, GLOBAL_FLAGS));
      return 0;
    }

    const command = resolveCommand(cmd);
    if (!command) {
      err(unknownCommandMessage(cmd));
      return 2;
    }

    // `-h` is `--help` on every command, as the global help says. A token after a
    // bare `--` is a positional, so it is not read as the help request.
    const options = optionTokens(rest);
    if (options.includes('--help') || options.includes('-h')) {
      out(await helpOf(command));
      return 0;
    }

    // The parser refuses a positional past the command's declared arity (none when it
    // declares none), so a token the command would not read never reaches `run`.
    // The api barrel loads only here: a command whose flags include `--help`
    // returned above, so printing help never pays for it.
    const api = await loadApi();
    const parsed = parseArgs(command.name, rest, command.flags, command.positionals);
    const ctx: CommandCtx = { args: parsed, api, out, err, write };
    return await command.run(ctx);
  } catch (e) {
    if (e instanceof UsageError) {
      err(e.message);
      return 2;
    }
    if (e instanceof CliError) {
      err(e.message);
      return 1;
    }
    throw e;
  }
}
