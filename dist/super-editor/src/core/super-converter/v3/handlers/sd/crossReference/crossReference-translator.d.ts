import { NodeTranslator } from '../../../node-translator/index.js';
/** @type {import('@translator').NodeTranslatorConfig} */
export declare const config: {
    xmlName: string;
    sdNodeOrKeyName: string;
    type: "node";
    encode: (params: any) => {
        type: string;
        attrs: {
            instruction: any;
            fieldType: any;
            target: any;
            display: string;
            resolvedText: string;
            marksAsAttrs: any;
        };
        content: any;
    };
    decode: (params: any) => any[];
};
/** @type {import('@translator').NodeTranslator} */
export declare const translator: Readonly<NodeTranslator>;
//# sourceMappingURL=crossReference-translator.d.ts.map