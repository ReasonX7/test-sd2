/**
 * @typedef {import('../../../types').Editor} Editor
 * @typedef {import('../../../types').ValidatorLogger} ValidatorLogger
 */
export declare function createNumberingValidator({ editor, logger }: {
    editor: any;
    logger: any;
}): () => {
    results: string[];
    modified: boolean;
};
//# sourceMappingURL=numbering-validator.d.ts.map