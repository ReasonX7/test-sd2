/**
 * Maps `w:val` on <w:tab> to `tabType` in SuperDoc.
 * @param {Object} attributes
 * @returns {string|undefined}
 */
export declare const encode: (attributes: any) => any;
/**
 * Maps `tabType` in SuperDoc back to `w:val`.
 * @param {Object} attrs
 * @returns {string|undefined}
 */
export declare const decode: (attrs: any) => any;
/** @type {import('@translator').AttrConfig} */
export declare const attrConfig: Readonly<{
    xmlName: "w:val";
    sdName: "tabType";
    encode: (attributes: any) => any;
    decode: (attrs: any) => any;
}>;
//# sourceMappingURL=w-tab-type.d.ts.map