/**
 * Get the (parsed) linked style from the styles.xml
 * @category Helper
 * @param {string} styleId - The styleId of the linked style
 * @param {Array} styles - The styles array
 * @returns {Object} The linked style and its parent
 * @example
 * const { linkedStyle, basedOnStyle } = getLinkedStyle('Heading1', styles);
 */
export declare const getLinkedStyle: (styleId: any, styles?: never[]) => {
    linkedStyle: undefined;
    basedOnStyle: undefined;
};
/**
 * Convert spacing attributes to CSS style object
 * @category Helper
 * @param {Object} spacing - The spacing object
 * @returns {Object} CSS style properties
 * @private
 */
export declare const getSpacingStyle: (spacing: any) => {
    "line-height"?: undefined;
} | {
    "line-height": string;
};
/**
 * Convert spacing object to a CSS style string
 * @category Helper
 * @param {Object} spacing - The spacing object
 * @param {Array} marks - The marks array for font size reference
 * @returns {string} The CSS style string
 * @private
 */
export declare const getSpacingStyleString: (spacing: any, marks: any, isListItem: any) => string;
/**
 * Convert mark attributes to CSS styles
 * @category Helper
 * @param {Array} attrs - Array of mark attributes
 * @returns {string} CSS style string
 * @private
 */
export declare const getMarksStyle: (attrs: any) => string;
/**
 * Get a sorted list of paragraph quick-format styles from the editor
 * @category Helper
 * @param {Object} editor - The editor instance
 * @returns {Array} Sorted list of paragraph styles
 * @example
 * const quickStyles = getQuickFormatList(editor);
 * // Returns paragraph styles sorted by name
 */
export declare const getQuickFormatList: (editor: any) => any;
/**
 * Convert linked styles and current node marks into a CSS decoration string
 * @category Helper
 * @param {Object} linkedStyle - The linked style object
 * @param {Object} basedOnStyle - The basedOn style object
 * @param {Object} node - The current node
 * @param {Object} parent - The parent of current node
 * @param {boolean} _includeSpacing - Whether to include spacing styles (currently unused)
 * @returns {string} The CSS style string for decorations
 * @note Node marks take precedence over linked style properties per Word behavior
 * @private
 */
export declare const generateLinkedStyleString: (linkedStyle: any, basedOnStyle: any, node: any, parent: any, _includeSpacing?: boolean) => string;
/**
 * Apply a linked style to a transaction
 * @category Helper
 * @param {Object} tr - The transaction to mutate
 * @param {Object} editor - The editor instance
 * @param {Object} style - The linked style to apply
 * @returns {boolean} Whether the transaction was modified
 * @example
 * const success = applyLinkedStyleToTransaction(tr, editor, headingStyle);
 * @note Clears existing formatting marks when applying styles
 * @note Handles both cursor position and selection ranges
 */
export declare const applyLinkedStyleToTransaction: (tr: any, editor: any, style: any) => boolean;
export declare const stepInsertsTextIntoStyledParagraph: (tr: any, oldEditorState: any, step: any, stepIndex: any) => boolean;
//# sourceMappingURL=helpers.d.ts.map