import { Editor } from '../../core/Editor';
/**
 * Load a test docx file into a map of file names to their content
 * @param {string} name The name of the file in the test data folder
 * @returns {Promise<Object>} The test data as a map of file names to their content
 */
export declare const getTestDataByFileName: (name: any) => Promise<{}>;
export declare const getExtractedDocxData: (folderName: any) => Promise<{}>;
export declare const getTestDataAsFileBuffer: (name: any) => Promise<NonSharedBuffer>;
/**
 * Get test data for editor tests
 *
 * @param {string} filename
 * @returns {Promise<[Object, Object, Object, Object]>}
 */
export declare const loadTestDataForEditorTests: (filename: any) => Promise<{
    docx: any;
    media: any;
    mediaFiles: any;
    fonts: any;
}>;
export declare const getMinimalTranslatedLinkedStyles: () => {
    docDefaults: {
        runProperties: {};
        paragraphProperties: {};
    };
    latentStyles: {};
    styles: {
        Normal: {
            styleId: string;
            type: string;
            default: boolean;
            name: string;
            runProperties: {};
            paragraphProperties: {};
        };
    };
};
/**
 * Instantiate a new test editor instance and wait for it to be ready.
 *
 * This function creates an Editor and waits for async initialization to complete
 * before returning. This ensures the editor's state and renderer are fully initialized
 * before tests attempt to use methods like exportDocx() that depend on the state.
 *
 * @param {Object} options Editor options
 * @returns {Promise<{editor: Editor, dispatch: Function}>} A promise that resolves with the initialized editor
 */
export declare const initTestEditor: (options?: {}) => {
    editor: Editor;
    dispatch: (tr: import('../../../../../node_modules/.pnpm/prosemirror-state@1.4.4/node_modules/prosemirror-state/dist/index.js').Transaction) => void;
};
/**
 * Get a new transaction from an editor instance
 *
 * @param {Editor} editor
 * @returns {Transaction} A new transaction instance
 */
export declare const getNewTransaction: (editor: any) => any;
//# sourceMappingURL=helpers.d.ts.map