/**
 * Encoder for the 'w:customMarkFollows' attribute on the <w:footnoteReference> element.
 * Maps to the 'customMarkFollows' attribute in SuperDoc.
 * This attribute indicates that a custom mark (symbol) follows the footnote reference.
 *
 * @param {Record<string, any>} attributes
 * @returns {boolean|undefined}
 */
export declare const encode: (attributes: any) => true | undefined;
/**
 * Decoder for the 'customMarkFollows' attribute in SuperDoc.
 * Maps to the 'w:customMarkFollows' attribute in OOXML.
 *
 * @param {Record<string, any>} attrs
 * @returns {string|undefined}
 */
export declare const decode: (attrs: any) => "1" | undefined;
/** @type {import('@translator').AttrConfig} */
export declare const attrConfig: Readonly<{
    xmlName: "w:customMarkFollows";
    sdName: "customMarkFollows";
    encode: (attributes: any) => true | undefined;
    decode: (attrs: any) => "1" | undefined;
}>;
//# sourceMappingURL=w-customMarkFollows.d.ts.map