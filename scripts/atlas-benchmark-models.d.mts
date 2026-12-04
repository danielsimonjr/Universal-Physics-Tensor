/**
 * The model of the atlas benchmark instances: the `benchmark-model` role of the models file.
 * The file is read at each call.
 */
export function loadBenchmarkModel(env?: Record<string, string | undefined>): Promise<string>;

/** Extract the one JSON value from a model reply. */
export function parseReply(text: string): unknown;
