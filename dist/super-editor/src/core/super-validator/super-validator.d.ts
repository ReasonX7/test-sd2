/**
 * @typedef {import('./types').ElementInfo} ElementInfo
 * @typedef {import('./types').DocumentAnalysis} DocumentAnalysis
 * @typedef {import('./types').ValidatorFunction} ValidatorFunction
 * @typedef {import('./types').ValidatorRequirements} ValidatorRequirements
 * @typedef {import('./types').SuperValidatorOptions} SuperValidatorOptions
 * @typedef {import('./types').Editor} Editor
 * @typedef {import('./types').ValidatorLogger} ValidatorLogger
 * @typedef {import('./types').StateValidator} StateValidator
 * @typedef {import('prosemirror-model').Mark} Mark
 * @typedef {import('prosemirror-model').Node} Node
 */
/**
 * Main class for validating XML documents in the Super Editor.
 */
export declare class SuperValidator {
    #private;
    /**
     * Create a SuperValidator instance.
     * @param {SuperValidatorOptions} options - Options for the validator.
     */
    constructor(options: any);
    /**
     * Validate the active document in the editor. Triggered automatically on editor initialization.
     * @returns {{ modified: boolean, results: Array<{ key: string, results: string[] }> }}
     */
    validateActiveDocument(): {
        modified: boolean;
        results: any[];
    };
    /**
     * Validate the exported document in the editor. Triggered automatically on editor export.
     * @returns {{ modified: boolean, results: Array<{ key: string, results: string[] }> }}
     */
    validateDocumentExport(): {
        modified: boolean;
        results: any[];
    };
}
//# sourceMappingURL=super-validator.d.ts.map