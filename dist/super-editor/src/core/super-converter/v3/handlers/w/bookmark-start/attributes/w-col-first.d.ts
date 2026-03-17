/**
 * Encoder for the 'w:colFirst' attribute on the <w:bookmarkStart> element.
 * Maps to the 'colFirst' attribute in SuperDoc.
 * @param {Object} attributes - The attributes from the OOXML element.
 * @returns {string|undefined} The colFirst value.
 */
export declare const encode: (attributes: any) => any;
/**
 * Decoder for the 'colFirst' attribute in SuperDoc.
 * Maps to the 'w:colFirst' attribute in OOXML.
 * @param {Object} attrs - The attributes from the SuperDoc element.
 * @returns {string|undefined} The colFirst value.
 */
export declare const decode: (attrs: any) => any;
/** @type {import('@translator').AttrConfig} */
export declare const attrConfig: Readonly<{
    xmlName: "w:colFirst";
    sdName: "colFirst";
    encode: (attributes: any) => any;
    decode: (attrs: any) => any;
}>;
//# sourceMappingURL=w-col-first.d.ts.map