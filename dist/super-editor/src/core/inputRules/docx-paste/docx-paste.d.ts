/**
 * Main handler for pasted DOCX content.
 *
 * @param {string} html The string being pasted
 * @param {Editor} editor The SuperEditor instance
 * @param {Object} view The ProseMirror view
 * @param {Object} plugin The plugin instance
 * @returns
 */
export declare const handleDocxPaste: (html: any, editor: any, view: any) => boolean;
export declare const wrapTextsInRuns: (doc: any) => any;
export declare const generateListPath: (level: any, levels: any, start: any) => any[];
//# sourceMappingURL=docx-paste.d.ts.map