import { NodeTranslator } from '../../../node-translator/node-translator';
/** @type {Set<string>} */
export declare const SUPPORTED_ALTERNATE_CONTENT_REQUIRES: Set<string>;
/**
 * @param {import('@translator').SCEncoderConfig} params
 * @returns {import('@translator').SCEncoderResult}
 */
declare function encode(params: any): any;
/**
 * @param {import('@translator').SCDecoderConfig} params
 * @returns {import('@translator').SCDecoderResult}
 */
declare function decode(params: any): {
    name: string;
    elements: {
        name: string;
        attributes: {
            Requires: string;
        };
        elements: {
            name: string;
            elements: any[];
        }[];
    }[];
};
/** @type {import('@translator').NodeTranslatorConfig} */
export declare const config: {
    xmlName: string;
    sdNodeOrKeyName: any[];
    type: "node";
    encode: typeof encode;
    decode: typeof decode;
    attributes: any[];
};
/**
 * Selects the best-fit mc:AlternateContent branch, mirroring the legacy importer logic.
 * @param {import('@translator').SCExtraParams['node']} node
 * @returns {{ branch: import('@translator').XmlNode|null, elements: import('@translator').XmlNode[]|null }}
 */
export declare function selectAlternateContentElements(node: any): {
    branch: any;
    elements: any;
};
/**
 * @type {import('@translator').NodeTranslator}
 */
export declare const translator: Readonly<NodeTranslator>;
export {};
//# sourceMappingURL=alternate-content-translator.d.ts.map