/**
 * @enum {string}
 */
export declare const TranslatorTypes: Readonly<{
    NODE: "node";
    ATTRIBUTE: "attribute";
}>;
/**
 * @typedef {keyof typeof TranslatorTypes} TranslatorTypeKey
 * @typedef {typeof TranslatorTypes[TranslatorTypeKey]} TranslatorType
 * @typedef {string} XmlNodeName
 * @typedef {string|string[]} SuperDocNodeOrKeyName
 */
/**
 * @typedef {Object} AttrConfig
 * @property {string} xmlName - The name of the attribute in OOXML
 * @property {string} sdName - The name of the attribute in SuperDoc
 * @property {Function} [encode] - Function to encode the attribute from OOXML to SuperDoc
 * @property {Function} [decode] - Function to decode the attribute from SuperDoc to OOXML
 */
/** @typedef {import('../../v2/importer/types').NodeHandlerParams} SCEncoderConfig */
/** @typedef {import('../../v2/types').SuperDocNode} SCEncoderResult */
/** @typedef {import('@superdoc/common').Comment} Comment */
/**
 * @typedef {Object} SCDecoderConfig
 * @property {{ attrs?: any, marks?: any[], type: string, content?: any[], text?: string }} node
 * @property {any[]} [children]
 * @property {any[]} [relationships]
 * @property {Comment[]} [comments]
 * @property {'external' | 'clean'} [commentsExportType]
 * @property {any[]} [exportedCommentDefs]
 * @property {Record<string, any>} [extraParams]
 * @property {import('../../../Editor').Editor} [editor]
 */
/** @typedef {{ name: string, attributes?: any, elements: any[] }} SCDecoderResult */
/**
 * @callback NodeTranslatorEncodeFn
 * @param {SCEncoderConfig} params
 * @param {EncodedAttributes} [encodedAttrs]
 * @returns {import('../../v2/types').SuperDocNode}
 */
/**
 * @callback NodeTranslatorDecodeFn
 * @param {SCDecoderConfig} params
 * @param {DecodedAttributes} [decodedAttrs]
 * @returns {import('../../v2/types').OpenXmlNode | import('../../v2/types').OpenXmlNode[]}
 */
/** @callback MatchesEncodeFn @param {any[]} nodes @param {any} [ctx] @returns {boolean} */
/** @callback MatchesDecodeFn @param {any} node @param {any} [ctx] @returns {boolean} */
/**
 * @typedef {Object} EncodedAttributes
 */
/**
 * @typedef {Object} DecodedAttributes
 */
/**
 * @typedef {Object} NodeTranslatorConfig
 * @property {string} xmlName - The name of the node in OOXML
 * @property {SuperDocNodeOrKeyName} sdNodeOrKeyName - The name of the node in SuperDoc
 * @property {TranslatorType} [type="node"] - The type of the translator.
 * @property {NodeTranslatorEncodeFn} encode - The function to encode the data.
 * @property {NodeTranslatorDecodeFn} [decode] - The function to decode the data.
 * @property {number} [priority] - The priority of the handler.
 * @property {AttrConfig[]} [attributes] - Attribute handlers list.
 * @property {MatchesEncodeFn} [matchesEncode] - The function to check if the handler can encode the data.
 * @property {MatchesDecodeFn} [matchesDecode] - The function to check if the handler can decode the data.
 */
export declare class NodeTranslator {
    /** @type {string} */
    xmlName: any;
    /** @type {SuperDocNodeOrKeyName} */
    sdNodeOrKeyName: any;
    /** @type {number} */
    priority: number;
    /** @type {NodeTranslatorEncodeFn} */
    encodeFn: any;
    /** @type {NodeTranslatorDecodeFn} */
    decodeFn: any;
    /** @type {MatchesEncodeFn} */
    matchesEncode: any;
    /** @type {MatchesDecodeFn} */
    matchesDecode: any;
    /** @type {typeof TranslatorTypes} */
    static translatorTypes: Readonly<{
        NODE: "node";
        ATTRIBUTE: "attribute";
    }>;
    /** @type {AttrConfig[]} */
    attributes: any;
    /**
     * @param {string} xmlName
     * @param {SuperDocNodeOrKeyName} sdNodeOrKeyName
     * @param {NodeTranslatorEncodeFn} encode
     * @param {NodeTranslatorDecodeFn} decode
     * @param {number} [priority]
     * @param {MatchesEncodeFn} [matchesEncode]
     * @param {MatchesDecodeFn} [matchesDecode]
     * @param {AttrConfig[]} [attributes]
     */
    constructor(xmlName: any, sdNodeOrKeyName: any, encode: any, decode: any, priority: any, matchesEncode: any, matchesDecode: any, attributes: any);
    /**
     * Encode the attributes for the node.
     * @param {SCEncoderConfig} params
     * @returns {Object} Encoded attributes object.
     */
    encodeAttributes(params: any): {};
    /**
     * Decode the attributes for the node.
     * @param {SCDecoderConfig} params
     * @returns {Object} Decoded attributes object.
     */
    decodeAttributes(params: any): {};
    /**
     * Decode the attributes for the node.
     * @param {SCDecoderConfig} params
     * @returns {Object} Decoded attributes object.
     */
    decode(params: any): any;
    /**
     * Encode the attributes for the node.
     * @param {SCEncoderConfig} params
     * @returns {Object} Encoded attributes object.
     */
    encode(params: any): any;
    /**
     * Create a new NodeTranslator instance from a configuration object.
     * @param {NodeTranslatorConfig} config - The configuration object.
     * @returns {NodeTranslator} The created NodeTranslator instance.
     */
    static from(config: any): Readonly<NodeTranslator>;
    /**
     * Convert the NodeTranslator instance to a string representation.
     * @returns {string} - The string representation of the NodeTranslator instance.
     */
    toString(): string;
}
//# sourceMappingURL=node-translator.d.ts.map