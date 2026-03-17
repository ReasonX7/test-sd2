import { NodeTranslator } from '../../../node-translator/index.js';
/**
 * Decode a SuperDoc tab node back into OOXML <w:tab> wrapped in a run.
 * @param {import('@translator').SCDecoderConfig} params
 * @param {import('@translator').DecodedAttributes} [decodedAttrs] - The already decoded attributes
 * @returns {import('@translator').SCDecoderResult}
 */
declare function decode(params: any, decodedAttrs?: {}): {
    name: string;
    elements: {
        name: string;
        elements: never[];
    }[];
} | undefined;
/** @type {import('@translator').NodeTranslatorConfig} */
export declare const config: {
    xmlName: string;
    sdNodeOrKeyName: string;
    type: "node";
    encode: (_: any, encodedAttrs?: {}) => {
        type: string;
    };
    decode: typeof decode;
    attributes: (Readonly<{
        xmlName: "w:val";
        sdName: "tabType";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }> | Readonly<{
        xmlName: "w:leader";
        sdName: "leader";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }> | Readonly<{
        xmlName: "w:pos";
        sdName: "pos";
        encode: (attributes: any) => number | null;
        decode: (attrs: any) => any;
    }>)[];
};
/**
 * The NodeTranslator instance for the <w:tab> element.
 * @type {import('@translator').NodeTranslator}
 */
export declare const translator: Readonly<NodeTranslator>;
export {};
//# sourceMappingURL=tab-translator.d.ts.map