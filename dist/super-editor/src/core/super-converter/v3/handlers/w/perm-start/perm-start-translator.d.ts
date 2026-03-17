import { NodeTranslator } from '../../../node-translator/index.js';
/** @type {import('@translator').NodeTranslatorConfig} */
export declare const config: {
    xmlName: string;
    sdNodeOrKeyName: string[];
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
        xmlName: "w:edGrp";
        sdName: "edGrp";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }> | Readonly<{
        xmlName: "w:ed";
        sdName: "ed";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }> | Readonly<{
        xmlName: "w:colFirst";
        sdName: "colFirst";
        encode: (attributes: any) => number | undefined;
        decode: (attrs: any) => string | undefined;
    }> | Readonly<{
        xmlName: "w:colLast";
        sdName: "colLast";
        encode: (attributes: any) => number | undefined;
        decode: (attrs: any) => string | undefined;
    }>)[];
};
/**
 * The NodeTranslator instance for the <w:permStart> element.
 * @type {import('@translator').NodeTranslator}
 */
export declare const translator: Readonly<NodeTranslator>;
//# sourceMappingURL=perm-start-translator.d.ts.map