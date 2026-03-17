/**
 * Get the (first) text from a node
 * @param {Object} node The node to get the text from
 * @returns {string} The text from the node
 */
export declare const getTextFromNode: (node: any) => string;
/**
 * Simplify getting exported data from the editor for export testing
 * Pass in a docx file in the test data folder, and returns the exported result
 * @param {string} name The name of the file in the test data folder
 * @returns {Promise<Object>} The exported result
 */
export declare const getExportedResult: (name: any, comments?: never[]) => Promise<any>;
export declare const getExportMediaFiles: (name: any, comments?: never[]) => Promise<any>;
export declare const getExportedResultForAnnotations: (isFinalDoc: any) => Promise<{
    result: any;
    params: any;
}>;
/**
 * Export a result using a base docx (for namespaces/body) but custom document content.
 * Useful for round-trip tests where we craft specific nodes/attrs.
 * @param {Array<Object>} content Array of SuperDoc nodes (e.g., paragraphs)
 * @param {string} [baseName='blank-doc.docx'] Optional base test file name
 * @returns {Promise<Object>} The exported OOXML result JSON
 */
export declare const getExportedResultWithDocContent: (content: any, baseName?: string) => Promise<any>;
//# sourceMappingURL=export-helpers.d.ts.map