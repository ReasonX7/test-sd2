import { NodeTranslator } from '../../../node-translator/index.js';
/** @type {import('@translator').NodeTranslatorConfig} */
export declare const config: {
    xmlName: string;
    sdNodeOrKeyName: string;
    type: "node";
    encode: (params: any, encodedAttrs?: {}) => {
        type: string;
        attrs: {};
    };
    decode: (params: any, decodedAttrs?: {}) => {
        name: string;
        elements: never[];
    };
    attributes: (Readonly<{
        xmlName: "w:id";
        sdName: "id";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }> | Readonly<{
        xmlName: "w:name";
        sdName: "name";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }> | Readonly<{
        xmlName: "w:colFirst";
        sdName: "colFirst";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }> | Readonly<{
        xmlName: "w:colLast";
        sdName: "colLast";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }> | Readonly<{
        xmlName: "w:displacedByCustomXml";
        sdName: "displacedByCustomXml";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }>)[];
};
/**
 * The NodeTranslator instance for the <w:bookmarkStart> element.
 * @type {import('@translator').NodeTranslator}
 */
export declare const translator: Readonly<NodeTranslator>;
//# sourceMappingURL=bookmark-start-translator.d.ts.map