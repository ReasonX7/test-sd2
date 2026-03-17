/**
 * Normalize "off" values used by cascade-aware formatting marks.
 * @param {unknown} value
 * @returns {boolean}
 */
export declare const isOffValue: (value: any) => boolean;
/** @type {Record<string, (attrs?: Record<string, unknown>) => boolean>} */
export declare const negationChecks: {
    bold: (attrs?: {}) => boolean;
    italic: (attrs?: {}) => boolean;
    strike: (attrs?: {}) => boolean;
    underline: (attrs?: {}) => boolean;
    color: (attrs?: {}) => boolean;
    highlight: (attrs?: {}) => boolean;
};
/**
 * Determine whether a mark is currently negated (explicitly turning formatting off).
 * @param {string} name
 * @param {Record<string, unknown>} [attrs]
 * @returns {boolean}
 */
export declare const isNegatedMark: (name: any, attrs?: {}) => boolean;
export default isNegatedMark;
//# sourceMappingURL=format-negation.d.ts.map