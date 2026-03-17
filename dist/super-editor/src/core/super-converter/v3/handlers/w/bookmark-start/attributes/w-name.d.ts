/**
 * Encoder for the 'w:name' attribute on the <w:bookmarkStart> element.
 * Maps to the 'name' attribute in SuperDoc.
 * @param {Object} attributes - The attributes from the OOXML element.
 * @returns {string|undefined} The name value.
 */
export declare const encode: (attributes: any) => any;
/**
 * Decoder for the 'name' attribute in SuperDoc.
 * Maps to the 'w:name' attribute in OOXML.
 * @param {Object} attrs - The attributes from the SuperDoc element.
 * @returns {string|undefined} The name value.
 */
export declare const decode: (attrs: any) => any;
/** @type {import('@translator').AttrConfig} */
export declare const attrConfig: Readonly<{
    xmlName: "w:name";
    sdName: "name";
    encode: (attributes: any) => any;
    decode: (attrs: any) => any;
}>;
//# sourceMappingURL=w-name.d.ts.map