/**
 * @typedef {import('prosemirror-model').Node} Node
 * @typedef {import('prosemirror-state').Transaction} Transaction
 * @typedef {import('../../../../types').ValidatorLogger} ValidatorLogger
 * @typedef {import('../../../../types').Editor} Editor
 * @typedef {import('../../../../types').ValidatorFunction} ValidatorFunction
 * @typedef {import('../../../../types').ElementInfo} ElementInfo
 */
/**
 * Image node validations
 *
 * 1. Ensure that every image node has a valid rId attribute.
 *
 * @param {{ editor: Editor, logger: ValidatorLogger }} ctx
 * @returns {ValidatorFunction}
 */
export declare function createImageNodeValidator({ editor, logger }: {
    editor: any;
    logger: any;
}): {
    (tr: any, analysis: any): {
        modified: boolean;
        results: any[];
    };
    requiredElements: {
        nodes: string[];
    };
};
//# sourceMappingURL=image-validator.d.ts.map