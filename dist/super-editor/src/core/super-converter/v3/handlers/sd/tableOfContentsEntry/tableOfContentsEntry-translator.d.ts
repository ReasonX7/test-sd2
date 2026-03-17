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
            marksAsAttrs: any;
        };
        content: any;
    };
    decode: (params: any) => any[];
};
/**
 * The NodeTranslator instance for the sd:tableOfContentsEntry element.
 * @type {import('@translator').NodeTranslator}
 */
export declare const translator: Readonly<NodeTranslator>;
//# sourceMappingURL=tableOfContentsEntry-translator.d.ts.map