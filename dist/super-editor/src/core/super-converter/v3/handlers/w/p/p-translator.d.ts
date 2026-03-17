import { NodeTranslator } from '../../../node-translator/index.js';
/** @type {import('@translator').NodeTranslatorConfig} */
export declare const config: {
    xmlName: string;
    sdNodeOrKeyName: string;
    type: "node";
    encode: (params: any, encodedAttrs?: {}) => {
        content: any;
        type: string;
        attrs: any;
        marks: never[];
    } | undefined;
    decode: (params: any, decodedAttrs?: {}) => any;
    attributes: (Readonly<{
        xmlName: "w:rsidDel";
        sdName: "rsidDel";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }> | Readonly<{
        xmlName: "w:rsidP";
        sdName: "rsidP";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }> | Readonly<{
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
        xmlName: "w:rsidRDefault";
        sdName: "rsidRDefault";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }> | Readonly<{
        xmlName: "w14:paraId";
        sdName: "paraId";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }> | Readonly<{
        xmlName: "w14:textId";
        sdName: "textId";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }>)[];
};
/**
 * The NodeTranslator instance for the <w:p> element.
 * @type {import('@translator').NodeTranslator}
 */
export declare const translator: Readonly<NodeTranslator>;
//# sourceMappingURL=p-translator.d.ts.map