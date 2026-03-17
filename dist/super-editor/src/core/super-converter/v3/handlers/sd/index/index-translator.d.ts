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
        };
        content: any;
    };
    decode: (params: any) => any;
};
/**
 * The NodeTranslator instance for the sd:index element.
 * @type {import('@translator').NodeTranslator}
 */
export declare const translator: Readonly<NodeTranslator>;
//# sourceMappingURL=index-translator.d.ts.map