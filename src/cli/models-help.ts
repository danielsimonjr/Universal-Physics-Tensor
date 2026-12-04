/**
 * The live lines of a command help that name the model and the host of a role of the models file.
 *
 * Only the help of the one command that needs a model calls this module. It loads the models file
 * reader when it runs, and never when it loads, so no other help and no other command pays for it.
 *
 * @module cli/models-help
 * @internal
 */

/** The help lines of the embed role. */
export async function embedRoleHelp(env: Record<string, string | undefined> = process.env): Promise<string> {
  return roleHelpLines((await import('../core/models-file.js')).EMBED_ROLE, env);
}

/**
 * Two lines for the help of one command: the path of the models file, and the model and the host
 * of `role`. The function does not throw. A file that is missing or invalid gives the path and the
 * cause in place of the values, so a help request never fails on the file.
 */
export async function roleHelpLines(role: string, env: Record<string, string | undefined> = process.env): Promise<string> {
  const models = await import('../core/models-file.js');
  const path = models.modelsPath(env);
  try {
    const resolved = models.resolveRole(await models.readModelsFile(path), role);
    return `models file: ${path}\n  ${role} role: model ${resolved.model}, host ${resolved.host.url ?? resolved.host.name}`;
  } catch (error) {
    if (!(error instanceof models.ModelsFileError)) throw error;
    return `models file: ${path}\n  ${role} role: not read (${error.reason}). The model and the host come from the ${role} role of that file.`;
  }
}
