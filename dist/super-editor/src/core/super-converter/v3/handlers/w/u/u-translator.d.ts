import { NodeTranslator } from '../../../node-translator/index.js';
/** @type {import('@translator').NodeTranslatorConfig} */
export declare const config: {
    xmlName: string;
    sdNodeOrKeyName: string;
    type: "attribute";
    encode: (params: any, encodedAttrs?: {}) => {
        type: string;
        xmlName: string;
        sdNodeOrKeyName: string;
        attributes: {
            'w:val': string | null;
        };
    } | undefined;
    decode: (params: any) => {
        name: string;
        attributes: {};
    } | undefined;
    attributes: (Readonly<{
        xmlName: "w:val";
        sdName: "underline";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }> | Readonly<{
        xmlName: "w:color";
        sdName: "color";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }> | Readonly<{
        xmlName: "w:themeColor";
        sdName: "themeColor";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }> | Readonly<{
        xmlName: "w:themeTint";
        sdName: "themeTint";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }> | Readonly<{
        xmlName: "w:themeShade";
        sdName: "themeShade";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }>)[];
};
/**
 * The NodeTranslator instance for the w:u element.
 * @type {import('@translator').NodeTranslator}
 */
export declare const translator: Readonly<NodeTranslator>;
//# sourceMappingURL=u-translator.d.ts.map