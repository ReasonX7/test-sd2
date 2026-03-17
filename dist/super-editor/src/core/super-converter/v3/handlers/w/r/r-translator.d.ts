import { NodeTranslator } from '../../../node-translator/index.js';
/** @type {import('@translator').NodeTranslatorConfig} */
export declare const config: {
    xmlName: string;
    sdNodeOrKeyName: string;
    type: "node";
    encode: (params: any, encodedAttrs?: {}) => any[] | {
        type: string;
        content: any;
        attrs: any;
    } | undefined;
    decode: (params: any, decodedAttrs?: {}) => any;
    attributes: (Readonly<{
        xmlName: "w:rsidR";
        sdName: "rsidR";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }> | Readonly<{
        xmlName: "w:rsidRPr";
        sdName: "rsidRPr";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }> | Readonly<{
        xmlName: "w:rsidDel";
        sdName: "rsidDel";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }>)[];
};
/** @type {import('@translator').NodeTranslator} */
export declare const translator: Readonly<NodeTranslator>;
//# sourceMappingURL=r-translator.d.ts.map