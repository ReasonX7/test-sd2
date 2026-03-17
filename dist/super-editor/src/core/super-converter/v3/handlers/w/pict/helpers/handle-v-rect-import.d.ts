/**
 * Translate a `w:pict` node containing a `v:rect` into a `contentBlock`.
 * Returns `null` when the expected `v:rect` payload is missing.
 *
 * @param {{ pict?: { elements?: Array<{ name?: string, attributes?: Object }> } }} options
 * @returns {Array<{type: 'contentBlock', attrs: Object}>|null}
 */
export declare function handleVRectImport({ pict }: {
    pict: any;
}): {
    type: string;
    attrs: {};
}[] | null;
export declare function parsePointsToPixels(value: any): any;
/**
 * @param {Object} styleObject
 * @returns {string}
 */
export declare function buildVRectStyles(styleObject: any): string;
//# sourceMappingURL=handle-v-rect-import.d.ts.map