import { NodeTranslator } from '../../../node-translator/node-translator';
/**
 * @param {import('@translator').SCEncoderConfig} params
 * @returns {import('@translator').SCEncoderResult}
 */
declare function encode({ nodes, ...params }: {
    [x: string]: any;
    nodes: any;
}): any;
/**
 * @param {import('@translator').SCDecoderConfig} params
 * @returns {import('@translator').SCDecoderResult}
 */
declare function decode(params: any): any;
/** @type {import('@translator').NodeTranslatorConfig} */
export declare const config: {
    xmlName: string;
    sdNodeOrKeyName: string[];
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
//# sourceMappingURL=pict-translator.d.ts.map