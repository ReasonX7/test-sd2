import { resolveRunProperties, resolveParagraphProperties, combineRunProperties } from '@superdoc/style-engine/ooxml';
export { resolveRunProperties, resolveParagraphProperties, combineRunProperties };
/**
 * Encodes run property objects into mark definitions for the editor schema.
 * @param {Object} runProperties - Run properties extracted from DOCX.
 * @param {Object} docx - Parsed DOCX structure used for theme lookups.
 * @returns {Array<Object>} Mark definitions representing the run styling.
 */
export declare function encodeMarksFromRPr(runProperties: any, docx: any): {
    type: string;
    attrs: {};
}[];
/**
 * Converts paragraph properties into a CSS declaration map.
 * @param {Object} paragraphProperties - Paragraph properties after resolution.
 * @param {boolean} hasPreviousParagraph - Whether there is a preceding paragraph.
 * @param {Object | null} nextParagraphProps - Resolved properties of the next paragraph.
 * @returns {Object} CSS properties keyed by CSS property name.
 */
export declare function encodeCSSFromPPr(paragraphProperties: any, hasPreviousParagraph: any, nextParagraphProps: any): {};
/**
 * Converts run properties into a CSS declaration map.
 * @param {Object} runProperties - Run properties after resolution.
 * @param {Object} docx - Parsed DOCX content used for theme lookups.
 * @returns {Object} CSS properties keyed by CSS property name.
 */
export declare function encodeCSSFromRPr(runProperties: any, docx: any): {};
/**
 * Decodes mark definitions back into run property objects.
 * @param {Array<Object>} marks - Mark array from the editor schema.
 * @returns {Object} Run property object.
 */
export declare function decodeRPrFromMarks(marks: any): {};
/**
 * Converts paragraph spacing values into a CSS style object.
 * @param {Object} spacing - Spacing values expressed in twips.
 * @param {boolean} [isListItem] - Whether the spacing belongs to a list item (affects autospacing).
 * @returns {Object} CSS properties keyed by CSS property name.
 */
export declare const getSpacingStyle: (spacing: any, isListItem: any) => {};
//# sourceMappingURL=styles.d.ts.map