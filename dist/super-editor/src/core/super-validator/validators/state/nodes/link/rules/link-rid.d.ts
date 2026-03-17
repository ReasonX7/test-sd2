/**
 * @typedef {import('prosemirror-state').Transaction} Transaction
 * @typedef {import('../../../../../types').ValidatorLogger} ValidatorLogger
 * @typedef {import('../../../../../types').Editor} Editor
 * @typedef {import('../../../../../types').ValidatorFunction} ValidatorFunction
 * @typedef {import('../../../../../types').ElementInfo} ElementInfo
 */
/**
 * Ensure all link marks have a valid rId attribute.
 * @param {ElementInfo[]} links
 * @param {Editor} editor
 * @param {Transaction} tr
 * @param {ValidatorLogger} logger
 * @returns {{ modified: boolean, results: string[] }}
 */
export declare function ensureValidLinkRID(links: any, editor: any, tr: any, logger: any): {
    modified: boolean;
    results: any[];
};
//# sourceMappingURL=link-rid.d.ts.map