/**
 * Encoder for the 'w:colLast' attribute on the <w:permStart> element.
 * Maps to the 'colLast' attribute in SuperDoc.
 * @param {Object} attributes
 * @returns {number|undefined}
 */
export declare const encode: (attributes: any) => number | undefined;
/**
 * Decoder for the 'colLast' attribute in SuperDoc.
 * Maps to the 'w:colLast' attribute in OOXML.
 * @param {Object} attrs
 * @returns {string|undefined}
 */
export declare const decode: (attrs: any) => string | undefined;
/** @type {import('@translator').AttrConfig} */
export declare const attrConfig: Readonly<{
    xmlName: "w:colLast";
    sdName: "colLast";
    encode: (attributes: any) => number | undefined;
    decode: (attrs: any) => string | undefined;
}>;
//# sourceMappingURL=w-col-last.d.ts.map