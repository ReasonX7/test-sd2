/**
 * Maps `w:leader` on <w:tab> to `leader` in SuperDoc.
 * @param {Object} attributes
 * @returns {string|undefined}
 */
export declare const encode: (attributes: any) => any;
/**
 * Maps `leader` in SuperDoc back to `w:leader`.
 * @param {Object} attrs
 * @returns {string|undefined}
 */
export declare const decode: (attrs: any) => any;
/** @type {import('@translator').AttrConfig} */
export declare const attrConfig: Readonly<{
    xmlName: "w:leader";
    sdName: "leader";
    encode: (attributes: any) => any;
    decode: (attrs: any) => any;
}>;
//# sourceMappingURL=w-tab-leader.d.ts.map