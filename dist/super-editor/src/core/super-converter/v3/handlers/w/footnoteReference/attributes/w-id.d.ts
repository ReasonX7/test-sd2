/**
 * Encoder for the 'w:id' attribute on the <w:footnoteReference> element.
 * Maps to the 'id' attribute in SuperDoc.
 * @param {Record<string, any>} attributes
 * @returns {string|undefined}
 */
export declare const encode: (attributes: any) => any;
/**
 * Decoder for the 'id' attribute in SuperDoc.
 * Maps to the 'w:id' attribute in OOXML.
 * @param {Record<string, any>} attrs
 * @returns {string|undefined}
 */
export declare const decode: (attrs: any) => any;
/** @type {import('@translator').AttrConfig} */
export declare const attrConfig: Readonly<{
    xmlName: "w:id";
    sdName: "id";
    encode: (attributes: any) => any;
    decode: (attrs: any) => any;
}>;
//# sourceMappingURL=w-id.d.ts.map