/**
 * Encoder for the 'w14:textId' attribute on the <w:p> element.
 * Maps to the 'textId' attribute in SuperDoc.
 * @param {Object} attributes - The attributes from the OOXML element.
 * @returns {string|undefined} The corresponding textId value in SuperDoc, or undefined if not applicable.
 */
export declare const encode: (attributes: any) => any;
/**
 * Decoder for the 'w14:textId' attribute on the <w:p> element.
 * Maps to the 'textId' attribute in SuperDoc.
 * @param {Object} attrs - The attributes from the SuperDoc element.
 * @returns {string|undefined} The corresponding textId value in OOXML, or undefined if not applicable.
 */
export declare const decode: (attrs: any) => any;
/** @type {import('@translator').AttrConfig} */
export declare const attrConfig: Readonly<{
    xmlName: "w14:textId";
    sdName: "textId";
    encode: (attributes: any) => any;
    decode: (attrs: any) => any;
}>;
//# sourceMappingURL=w14-text-id.d.ts.map