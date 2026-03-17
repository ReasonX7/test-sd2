/**
 * Encoder for the 'w:displacedByCustomXml' attribute on the <w:permEnd> element.
 * Maps to the 'displacedByCustomXml' attribute in SuperDoc.
 * @param {Object} attributes
 * @returns {string|undefined}
 */
export declare const encode: (attributes: any) => any;
/**
 * Decoder for the 'displacedByCustomXml' attribute in SuperDoc.
 * Maps to the 'w:displacedByCustomXml' attribute in OOXML.
 * @param {Object} attrs
 * @returns {string|undefined}
 */
export declare const decode: (attrs: any) => any;
/** @type {import('@translator').AttrConfig} */
export declare const attrConfig: Readonly<{
    xmlName: "w:displacedByCustomXml";
    sdName: "displacedByCustomXml";
    encode: (attributes: any) => any;
    decode: (attrs: any) => any;
}>;
//# sourceMappingURL=w-displacedByCustomXml.d.ts.map