import { NodeTranslator } from '../../../node-translator/index.js';
/**
 * @param {import('@translator').SCDecoderConfig} params
 * @returns {import('@translator').SCDecoderResult}
 */
declare function decode(params: any): {
    name: string;
    attributes: {
        'w:id': any;
        'w:author': any;
        'w:authorEmail': any;
        'w:date': any;
    };
    elements: any[];
} | null;
/** @type {import('@translator').NodeTranslatorConfig} */
export declare const config: {
    xmlName: string;
    sdNodeOrKeyName: string;
    type: "attribute";
    encode: (params: any, encodedAttrs?: {}) => any;
    decode: typeof decode;
    attributes: {
        xmlName: any;
        sdName: null;
        encode: (attributes: any) => any;
        decode: (attributes: any) => any;
    }[];
};
/**
 * The NodeTranslator instance for the w:b element.
 * @type {import('@translator').NodeTranslator}
 */
export declare const translator: Readonly<NodeTranslator>;
export {};
//# sourceMappingURL=del-translator.d.ts.map