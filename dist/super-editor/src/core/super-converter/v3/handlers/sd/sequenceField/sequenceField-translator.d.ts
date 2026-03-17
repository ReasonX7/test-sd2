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
            identifier: any;
            format: string;
            restartLevel: number | null;
            resolvedNumber: string;
            marksAsAttrs: any;
        };
        content: any;
    };
    decode: (params: any) => any[];
};
/** @type {import('@translator').NodeTranslator} */
export declare const translator: Readonly<NodeTranslator>;
//# sourceMappingURL=sequenceField-translator.d.ts.map