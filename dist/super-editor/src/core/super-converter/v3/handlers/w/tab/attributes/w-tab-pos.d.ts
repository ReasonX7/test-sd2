/**
 * Maps `w:pos` on <w:tab> to `pos` in SuperDoc.
 * @param {Object} attributes
 * @returns {number|undefined}
 */
export declare const encode: (attributes: any) => number | null;
/**
 * Maps `pos` in SuperDoc back to `w:pos`.
 * @param {Object} attrs
 * @returns {string|undefined}
 */
export declare const decode: (attrs: any) => any;
/** @type {import('@translator').AttrConfig} */
export declare const attrConfig: Readonly<{
    xmlName: "w:pos";
    sdName: "pos";
    encode: (attributes: any) => number | null;
    decode: (attrs: any) => any;
}>;
//# sourceMappingURL=w-tab-pos.d.ts.map