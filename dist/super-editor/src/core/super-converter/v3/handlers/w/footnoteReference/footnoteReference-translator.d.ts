import { NodeTranslator } from '../../../node-translator/index.js';
/** @type {import('@translator').NodeTranslatorConfig} */
export declare const config: {
    xmlName: string;
    sdNodeOrKeyName: string;
    type: "node";
    encode: (_: any, encodedAttrs: any) => {
        type: string;
    };
    decode: (_params: any, decodedAttrs: any) => {
        name: string;
        elements: never[];
    };
    attributes: (Readonly<{
        xmlName: "w:id";
        sdName: "id";
        encode: (attributes: any) => any;
        decode: (attrs: any) => any;
    }> | Readonly<{
        xmlName: "w:customMarkFollows";
        sdName: "customMarkFollows";
        encode: (attributes: any) => true | undefined;
        decode: (attrs: any) => "1" | undefined;
    }>)[];
};
/** @type {import('@translator').NodeTranslator} */
export declare const translator: Readonly<NodeTranslator>;
//# sourceMappingURL=footnoteReference-translator.d.ts.map