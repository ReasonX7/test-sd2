/**
 * Encoder for the 'w:colLast' attribute on the <w:bookmarkStart> element.
 * Maps to the 'colLast' attribute in SuperDoc.
 * @param {Object} attributes - The attributes from the OOXML element.
 * @returns {string|undefined} The colLast value.
 */
export declare const encode: (attributes: any) => any;
/**
 * Decoder for the 'colLast' attribute in SuperDoc.
 * Maps to the 'w:colLast' attribute in OOXML.
 * @param {Object} attrs - The attributes from the SuperDoc element.
 * @returns {string|undefined} The colLast value.
 */
export declare const decode: (attrs: any) => any;
/** @type {import('@translator').AttrConfig} */
export declare const attrConfig: Readonly<{
    xmlName: "w:colLast";
    sdName: "colLast";
    encode: (attributes: any) => any;
    decode: (attrs: any) => any;
}>;
//# sourceMappingURL=w-col-last.d.ts.map