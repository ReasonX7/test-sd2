/**
 * Encoder for the 'w:ed' attribute on the <w:permStart> element.
 * Maps to the 'ed' attribute in SuperDoc.
 * @param {Object} attributes
 * @returns {string|undefined}
 */
export declare const encode: (attributes: any) => any;
/**
 * Decoder for the 'ed' attribute in SuperDoc.
 * Maps to the 'w:ed' attribute in OOXML.
 * @param {Object} attrs
 * @returns {string|undefined}
 */
export declare const decode: (attrs: any) => any;
/** @type {import('@translator').AttrConfig} */
export declare const attrConfig: Readonly<{
    xmlName: "w:ed";
    sdName: "ed";
    encode: (attributes: any) => any;
    decode: (attrs: any) => any;
}>;
//# sourceMappingURL=w-ed.d.ts.map