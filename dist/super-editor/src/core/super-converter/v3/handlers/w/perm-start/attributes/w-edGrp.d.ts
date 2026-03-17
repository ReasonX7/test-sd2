/**
 * Encoder for the 'w:edGrp' attribute on the <w:permStart> element.
 * Maps to the 'edGrp' attribute in SuperDoc.
 * @param {Object} attributes
 * @returns {string|undefined}
 */
export declare const encode: (attributes: any) => any;
/**
 * Decoder for the 'edGrp' attribute in SuperDoc.
 * Maps to the 'w:edGrp' attribute in OOXML.
 * @param {Object} attrs
 * @returns {string|undefined}
 */
export declare const decode: (attrs: any) => any;
/** @type {import('@translator').AttrConfig} */
export declare const attrConfig: Readonly<{
    xmlName: "w:edGrp";
    sdName: "edGrp";
    encode: (attributes: any) => any;
    decode: (attrs: any) => any;
}>;
//# sourceMappingURL=w-edGrp.d.ts.map