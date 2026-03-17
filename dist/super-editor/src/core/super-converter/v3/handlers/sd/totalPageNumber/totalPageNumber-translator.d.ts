import { NodeTranslator } from '../../../node-translator/index.js';
/** @type {import('@translator').NodeTranslatorConfig} */
export declare const config: {
    xmlName: string;
    sdNodeOrKeyName: string;
    type: "node";
    encode: (params: any) => {
        type: string;
        attrs: {
            marksAsAttrs: any[];
        };
    };
    decode: (params: any) => ({
        name: string;
        elements: ({
            name: string;
            elements: any[];
            attributes?: undefined;
        } | {
            name: string;
            attributes: {
                'w:fldCharType': string;
            };
            elements?: undefined;
        })[];
    } | {
        name: string;
        elements: ({
            name: string;
            elements: any[];
            attributes?: undefined;
        } | {
            name: string;
            attributes: {
                'xml:space': string;
            };
            elements: {
                type: string;
                text: string;
            }[];
        })[];
    })[];
};
/**
 * The NodeTranslator instance.
 * @type {import('@translator').NodeTranslator}
 */
export declare const translator: Readonly<NodeTranslator>;
//# sourceMappingURL=totalPageNumber-translator.d.ts.map