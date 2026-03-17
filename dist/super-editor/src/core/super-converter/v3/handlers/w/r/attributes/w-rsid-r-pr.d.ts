/**
 * Encoder for the 'w:rsidRPr' attribute on the <w:r> element.
 * Maps to the 'rsidRPr' attribute in SuperDoc.
 * @param {Object} attributes - The attributes from the OOXML element.
 * @returns {string|undefined} The corresponding rsidRPr value in SuperDoc, or undefined if not applicable.
 */
export declare const encode: (attributes: any) => any;
/**
 * Decoder for the 'w:rsidRPr' attribute on the <w:r> element.
 * Maps to the 'rsidRPr' attribute in SuperDoc.
 * @param {Object} attrs - The attributes from the SuperDoc element.
 * @returns {string|undefined} The corresponding rsidRPr value in OOXML, or undefined if not applicable.
 */
export declare const decode: (attrs: any) => any;
/** @type {import('@translator').AttrConfig} */
export declare const attrConfig: Readonly<{
    xmlName: "w:rsidRPr";
    sdName: "rsidRPr";
    encode: (attributes: any) => any;
    decode: (attrs: any) => any;
}>;
//# sourceMappingURL=w-rsid-r-pr.d.ts.map