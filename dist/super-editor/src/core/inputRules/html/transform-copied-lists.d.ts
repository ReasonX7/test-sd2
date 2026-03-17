/**
 * Handler for copied content which transforms list for Google Docs/Word.
 *
 * @param {string} html The copied html content
 * @returns {string} Result html to be inserted in clipboard data
 */
export declare const transformListsInCopiedContent: (html: any) => string;
/**
 * Returns value for list-style-type attribute of copied content
 */
export declare const getListStyleType: (numFmt: any, lvlText: any) => string | undefined;
/**
 * Returns parsed list level
 */
export declare const getLevel: (node: any) => number;
//# sourceMappingURL=transform-copied-lists.d.ts.map