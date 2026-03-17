/**
 * Encoder for the 'w:clear' attribute on the <w:br> element.
 * Maps to the 'clear' attribute in SuperDoc.
 * @param {Object} attributes - The attributes from the OOXML element.
 * @returns {string|undefined} The corresponding clear value in SuperDoc, or undefined if not applicable.
 */
export declare const encode: (attributes: any) => any;
/**
 * Decoder for the 'w:clear' attribute on the <w:br> element.
 * Maps to the 'clear' attribute in SuperDoc.
 * @param {Object} attrs - The attributes from the SuperDoc element.
 * @returns {string|undefined} The corresponding clear value in OOXML, or undefined if not applicable.
 */
export declare const decode: (attrs: any) => any;
/** @type {import('@translator').AttrConfig} */
export declare const attrConfig: Readonly<{
    xmlName: "w:clear";
    sdName: "clear";
    encode: (attributes: any) => any;
    decode: (attrs: any) => any;
}>;
//# sourceMappingURL=w-clear.d.ts.map