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
            instructionTokens: any;
            sourceIds: any[];
            resolvedText: string;
            marksAsAttrs: any;
        };
        content: any;
    };
    decode: (params: any) => any[];
};
/** @type {import('@translator').NodeTranslator} */
export declare const translator: Readonly<NodeTranslator>;
//# sourceMappingURL=citation-translator.d.ts.map