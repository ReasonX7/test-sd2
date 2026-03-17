/**
 * Cascade-aware toggle for marks that may be provided by styles (e.g., rStyle in runProperties).
 *
 * Behavior:
 * - If a negation mark is active → remove it (turn ON again)
 * - Else if an inline mark is active → remove it (turn OFF)
 * - Else if style provides the effect → add a negation mark (turn OFF style)
 * - Else → add regular inline mark (turn ON)
 *
 * @param {string} markName
 * @param {{
 *   negationAttrs?: Object,
 *   isNegation?: (attrs:Object)=>boolean,
 *   styleDetector?: ({state: any, selectionMarks: any[], markName: string})=>boolean,
 *   extendEmptyMarkRange?: boolean,
 * }} [options]
 */
export declare const toggleMarkCascade: (markName: any, options?: {}) => ({ state, chain, editor }: {
    state: any;
    chain: any;
    editor: any;
}) => any;
/**
 * Default style detector that checks run-level or paragraph-level styleId
 * @param {Object} params
 * @returns {boolean}
 */
export declare function defaultStyleDetector({ state, selectionMarks, markName, editor }: {
    state: any;
    selectionMarks: any;
    markName: any;
    editor: any;
}): boolean;
/**
 * Determines the effective style ID for the current selection/cursor position
 * by checking multiple sources in priority order.
 *
 * Priority hierarchy:
 * 1. Run-level rStyle from selection marks (highest priority)
 * 2. Cursor-adjacent node marks (handles boundaries where selection marks omit run mark)
 * 3. TextStyle styleId mark from selection marks
 * 4. Paragraph ancestor styleId (lowest priority)
 *
 * @param {Object} state - The ProseMirror editor state
 * @param {Array} selectionMarks - Array of marks from the current selection
 * @returns {string|null} The effective style ID, or null if none found
 */
export declare function getEffectiveStyleId(state: any, selectionMarks: any): any;
/**
 * Get the style ID from an array of marks.
 * @param {import('prosemirror-model').Mark[]} marks
 * @returns {string|null}
 */
export declare function getStyleIdFromMarks(marks: any): any;
/**
 * Maps a mark name to its corresponding style key.
 * Special case: both 'textStyle' and 'color' marks map to the 'color' style key.
 * All other mark names map directly to themselves.
 *
 * @param {string} markName - The name of the mark to map
 * @returns {string} The corresponding style key
 */
export declare function mapMarkToStyleKey(markName: any): any;
export declare function isStyleTokenEnabled(val: any): boolean;
//# sourceMappingURL=toggleMarkCascade.d.ts.map