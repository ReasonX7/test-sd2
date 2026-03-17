/**
 * OOXML unsignedInt bounds for wp:anchor@relativeHeight.
 * ECMA-376 defines unsignedInt as 0..4294967295.
 */
export declare const RELATIVE_HEIGHT_MIN = 0;
export declare const RELATIVE_HEIGHT_MAX = 4294967295;
/**
 * Check if a value is a valid OOXML unsignedInt (32-bit).
 *
 * @param {unknown} value
 * @returns {value is number}
 */
export declare function isValidRelativeHeight(value: any): boolean;
/**
 * Parse and normalize an OOXML relativeHeight value.
 *
 * Accepts:
 * - numbers that are already valid unsignedInt values
 * - digit-only strings (e.g. "251651584")
 *
 * Returns null for malformed, fractional, negative, or out-of-range values.
 *
 * @param {unknown} value
 * @returns {number|null}
 */
export declare function parseRelativeHeight(value: any): any;
//# sourceMappingURL=relative-height.d.ts.map