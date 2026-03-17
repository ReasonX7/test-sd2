/**
 * Encoder for the 'w:displacedByCustomXml' attribute on the <w:bookmarkStart> element.
 * Maps to the 'displacedByCustomXml' attribute in SuperDoc.
 * @param {Object} attributes - The attributes from the OOXML element.
 * @returns {string|undefined} The displacedByCustomXml value.
 */
export declare const encode: (attributes: any) => any;
/**
 * Decoder for the 'displacedByCustomXml' attribute in SuperDoc.
 * Maps to the 'w:displacedByCustomXml' attribute in OOXML.
 * @param {Object} attrs - The attributes from the SuperDoc element.
 * @returns {string|undefined} The displacedByCustomXml value.
 */
export declare const decode: (attrs: any) => any;
/** @type {import('@translator').AttrConfig} */
export declare const attrConfig: Readonly<{
    xmlName: "w:displacedByCustomXml";
    sdName: "displacedByCustomXml";
    encode: (attributes: any) => any;
    decode: (attrs: any) => any;
}>;
//# sourceMappingURL=w-displaced-by-custom-xml.d.ts.map