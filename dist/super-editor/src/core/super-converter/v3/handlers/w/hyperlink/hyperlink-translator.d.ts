import { NodeTranslator } from '../../../node-translator/index.js';
/**
 * Decode the hyperlink mark back into OOXML <w:hyperlink>.
 * @param {import('@translator').SCDecoderConfig} params
 * @returns {import('@translator').SCDecoderResult}
 */
declare function decode(params: any): {
    name: string;
    type: string;
    attributes: any;
    elements: any[];
};
/** @type {import('@translator').NodeTranslatorConfig} */
export declare const config: {
    xmlName: string;
    sdNodeOrKeyName: string;
    type: "node";
    encode: (params: any, encodedAttrs: any) => any;
    decode: typeof decode;
    attributes: {
        xmlName: any;
        sdName: any;
        encode: (attributes: any) => any;
        decode: (attributes: any) => any;
    }[];
};
/**
 * The NodeTranslator instance for the passthrough element.
 * @type {import('@translator').NodeTranslator}
 */
export declare const translator: Readonly<NodeTranslator>;
export {};
//# sourceMappingURL=hyperlink-translator.d.ts.map