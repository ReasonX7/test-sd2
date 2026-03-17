import { NodeTranslator } from '../../../node-translator/index.js';
/** @type {import('@translator').NodeTranslatorConfig} */
export declare const config: {
    xmlName: string;
    sdNodeOrKeyName: string;
    type: "node";
    encode: (params: any, encodedAttrs: any) => {
        type: string;
        content: any[];
        attrs: any;
    };
    decode: (params: any, decodedAttrs: any) => {
        name: string;
        attributes: any;
        elements: any[];
    };
    attributes: {
        xmlName: any;
        sdName: null;
        encode: (attributes: any) => any;
        decode: (attributes: any) => any;
    }[];
};
/**
 * The NodeTranslator instance for the passthrough element.
 * @type {import('@translator').NodeTranslator}
 */
export declare const translator: Readonly<NodeTranslator>;
//# sourceMappingURL=tr-translator.d.ts.map