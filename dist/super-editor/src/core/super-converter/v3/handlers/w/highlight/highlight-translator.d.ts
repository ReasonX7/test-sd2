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
            'w:val': any;
        };
    };
    decode: (params: any) => {
        name: string;
        attributes: {
            'w:val': any;
            'w:color'?: undefined;
            'w:fill'?: undefined;
        };
    } | {
        name: string;
        attributes: {
            'w:color': string;
            'w:val': string;
            'w:fill': any;
        };
    } | undefined;
    attributes: Readonly<{
        xmlName: "w:val";
        sdName: "highlight";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }>[];
};
/** @type {import('@translator').NodeTranslator} */
export declare const translator: Readonly<NodeTranslator>;
//# sourceMappingURL=highlight-translator.d.ts.map