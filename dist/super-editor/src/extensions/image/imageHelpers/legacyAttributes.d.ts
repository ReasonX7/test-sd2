/**
 * Normalize wrap attribute ensuring backward compatibility with legacy wrap fields.
 * @param {Object} attrs
 * @returns {{ type: string, attrs: Record<string, any> }}
 */
export declare const normalizeWrap: (attrs?: {}) => {
    type: any;
    attrs: any;
};
/**
 * Normalize margin offsets ensuring backward compatibility with legacy left offset.
 * @param {Object} marginOffset
 * @returns {{ horizontal?: number, top?: number, right?: number, bottom?: number }}
 */
export declare const normalizeMarginOffset: (marginOffset?: {}) => {
    horizontal: any;
};
/**
 * Convenience helper returning normalized wrap and marginOffset.
 * @param {Object} attrs
 * @returns {{ wrap: { type: string, attrs: Record<string, any> }, marginOffset: Record<string, any> }}
 */
export declare const getNormalizedImageAttrs: (attrs?: {}) => {
    wrap: {
        type: any;
        attrs: any;
    };
    marginOffset: {
        horizontal: any;
    };
};
//# sourceMappingURL=legacyAttributes.d.ts.map