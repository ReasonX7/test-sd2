import { NodeTranslator } from '../../../node-translator/index.js';
/** @type {import('@translator').NodeTranslatorConfig} */
export declare const config: {
    xmlName: string;
    sdNodeOrKeyName: string;
    type: "node";
    encode: (params: any, encodedAttrs?: {}) => {
        type: string;
        text: any;
        attrs: {
            type: any;
            attributes: any;
        };
        marks: never[];
    } | null;
    decode: (params: any) => any;
    attributes: {
        xmlName: any;
        sdName: null;
        encode: (attributes: any) => any;
        decode: (attributes: any) => any;
    }[];
};
/**
 * The NodeTranslator instance for the <w:t> element.
 * @type {import('@translator').NodeTranslator}
 */
export declare const translator: Readonly<NodeTranslator>;
//# sourceMappingURL=t-translator.d.ts.map