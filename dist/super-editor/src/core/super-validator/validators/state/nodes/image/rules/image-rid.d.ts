/**
 * @typedef {import('prosemirror-state').Transaction} Transaction
 * @typedef {import('../../../../../types').ValidatorLogger} ValidatorLogger
 * @typedef {import('../../../../../types').Editor} Editor
 * @typedef {import('../../../../../types').ElementInfo} ElementInfo
 */
/**
 * Ensure all image nodes have a valid rId attribute.
 * @param {ElementInfo[]} images
 * @param {Editor} editor
 * @param {Transaction} tr
 * @param {ValidatorLogger} logger
 * @returns {{ modified: boolean, results: string[] }}
 */
export declare function ensureValidImageRID(images: any, editor: any, tr: any, logger: any): {
    modified: boolean;
    results: any[];
};
//# sourceMappingURL=image-rid.d.ts.map