import { NodeTranslator } from '../../../node-translator/index.js';
/** @type {import('@translator').NodeTranslatorConfig} */
export declare const config: {
    xmlName: string;
    sdNodeOrKeyName: string;
    type: "node";
    encode: (_: any, encodedAttrs: any) => {
        type: string;
    };
    decode: (params: any, decodedAttrs: any) => {
        name: string;
        elements: {
            name: string;
        }[];
    } | undefined;
    attributes: (Readonly<{
        xmlName: "w:type";
        sdName: "lineBreakType";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }> | Readonly<{
        xmlName: "w:clear";
        sdName: "clear";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }>)[];
};
/**
 * The NodeTranslator instance for the passthrough element.
 * @type {import('@translator').NodeTranslator}
 */
export declare const translator: Readonly<NodeTranslator>;
//# sourceMappingURL=br-translator.d.ts.map