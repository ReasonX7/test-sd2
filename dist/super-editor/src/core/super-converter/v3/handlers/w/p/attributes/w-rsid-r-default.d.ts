/**
 * Encoder for the 'w:rsidRDefault' attribute on the <w:p> element.
 * Maps to the 'rsidRDefault' attribute in SuperDoc.
 * @param {Object} attributes - The attributes from the OOXML element.
 * @returns {string|undefined} The corresponding rsidRDefault value in SuperDoc, or undefined if not applicable.
 */
export declare const encode: (attributes: any) => any;
/**
 * Decoder for the 'w:rsidRDefault' attribute on the <w:p> element.
 * Maps to the 'rsidRDefault' attribute in SuperDoc.
 * @param {Object} attrs - The attributes from the SuperDoc element.
 * @returns {string|undefined} The corresponding rsidRDefault value in OOXML, or undefined if not applicable.
 */
export declare const decode: (attrs: any) => any;
/** @type {import('@translator').AttrConfig} */
export declare const attrConfig: Readonly<{
    xmlName: "w:rsidRDefault";
    sdName: "rsidRDefault";
    encode: (attributes: any) => any;
    decode: (attrs: any) => any;
}>;
//# sourceMappingURL=w-rsid-r-default.d.ts.map