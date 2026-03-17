/**
 * @typedef {import('prosemirror-state').Transaction} Transaction
 * @typedef {import('../../../../types').ValidatorLogger} ValidatorLogger
 * @typedef {import('../../../../types').Editor} Editor
 * @typedef {import('../../../../types').ValidatorFunction} ValidatorFunction
 * @typedef {import('../../../../types').ElementInfo} ElementInfo
 */
/**
 * Link mark validations
 *
 * 1. Ensure that every link mark has a valid rId attribute.
 *
 * @param {{ editor: Editor, logger: ValidatorLogger }} ctx
 * @returns {ValidatorFunction}
 */
export declare function createLinkMarkValidator({ editor, logger }: {
    editor: any;
    logger: any;
}): {
    (tr: any, analysis: any): {
        modified: boolean;
        results: any[];
    };
    requiredElements: {
        marks: string[];
    };
};
//# sourceMappingURL=link-validator.d.ts.map