/**
 * Creates a validator for Word document relationships (word/_rels/document.xml.rels)
 *
 * This validator ensures the relationships file is properly structured and contains
 * valid relationship entries that reference existing files and follow Word's conventions.
 *
 * @typedef {import('../../../types').Editor} Editor
 * @typedef {import('../../../types').ValidatorLogger} ValidatorLogger
 * @param {Object} params - Validator parameters
 * @param {Editor} params.editor - The editor instance containing the document
 * @param {ValidatorLogger} params.logger - Logger for validation messages
 * @returns {Function} Validator function that returns {results: string[], modified: boolean}
 */
export declare function createRelationshipsValidator({ editor, logger }: {
    editor: any;
    logger: any;
}): () => {
    results: any[];
    modified: boolean;
};
//# sourceMappingURL=relationships-validator.d.ts.map