import { NodeTranslator } from '../../../node-translator/node-translator';
/**
 * @param {import('@translator').SCEncoderConfig} params
 * @returns {import('@translator').SCEncoderResult}
 */
declare function encode(params: any): any;
/**
 * @param {import('@translator').SCDecoderConfig} params
 * @returns {import('@translator').SCDecoderResult}
 */
declare function decode(params: any): {
    name: string;
    elements: any[];
} | null;
/** @type {import('@translator').NodeTranslatorConfig} */
export declare const config: {
    xmlName: string;
    sdNodeOrKeyName: any[];
    type: "node";
    encode: typeof encode;
    decode: typeof decode;
    attributes: any[];
};
/**
 * @type {import('@translator').NodeTranslator}
 */
export declare const translator: Readonly<NodeTranslator>;
export {};
//# sourceMappingURL=drawing-translator.d.ts.map