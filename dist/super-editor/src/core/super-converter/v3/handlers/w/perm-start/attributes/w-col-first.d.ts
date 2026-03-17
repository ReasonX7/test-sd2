/**
 * Encoder for the 'w:colFirst' attribute on the <w:permStart> element.
 * Maps to the 'colFirst' attribute in SuperDoc.
 * @param {Object} attributes
 * @returns {number|undefined}
 */
export declare const encode: (attributes: any) => number | undefined;
/**
 * Decoder for the 'colFirst' attribute in SuperDoc.
 * Maps to the 'w:colFirst' attribute in OOXML.
 * @param {Object} attrs
 * @returns {string|undefined}
 */
export declare const decode: (attrs: any) => string | undefined;
/** @type {import('@translator').AttrConfig} */
export declare const attrConfig: Readonly<{
    xmlName: "w:colFirst";
    sdName: "colFirst";
    encode: (attributes: any) => number | undefined;
    decode: (attrs: any) => string | undefined;
}>;
//# sourceMappingURL=w-col-first.d.ts.map