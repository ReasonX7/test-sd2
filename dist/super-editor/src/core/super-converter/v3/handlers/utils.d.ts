/**
 * Generates a handler entity for a given node translator.
 * @param {string} handlerName - The name of the handler.
 * @param {import('../node-translator/').NodeTranslator} translator - The node translator object.
 * @returns { import("../../v2/importer/docxImporter").NodeHandlerEntry } The handler entity with the specified name.
 */
export declare const generateV2HandlerEntity: (handlerName: any, translator: any) => {
    handlerName: any;
    handler: (params: any) => {
        nodes: any[];
        consumed: number;
    };
};
/**
 * Helper to create simple property handlers with one-to-one mapping for properties with a single attribute (eg: 'w:val')
 * @param {string} xmlName The XML attribute name (with namespace).
 * @param {string|null} sdName The SuperDoc attribute name (without namespace). If null, it will be derived from xmlName.
 * @param {string} [attrName='w:val'] The specific attribute name to map to/from. Default is 'w:val'.
 * @param {function} [transformEncode=(v) => v] Optional transformation function to apply during encoding.
 * @param {function} [transformDecode=(v) => v] Optional transformation function to apply during decoding.
 * @returns {import('@translator').NodeTranslatorConfig} The attribute handler config with xmlName, sdName, encode, and decode functions.
 */
export declare function createSingleAttrPropertyHandler(xmlName: any, sdName?: null, attrName?: string, transformEncode?: null, transformDecode?: null): {
    xmlName: any;
    sdNodeOrKeyName: null;
    encode: ({ nodes }: {
        nodes: any;
    }) => any;
    decode: ({ node }: {
        node: any;
    }) => {
        name: any;
        attributes: {
            [attrName]: any;
        };
    } | undefined;
};
/**
 * Helper to create property handlers for boolean attributes (CT_OnOff => w:val)
 * @param {string} xmlName The XML attribute name (with namespace).
 * @param {string|null} sdName The SuperDoc attribute name (without namespace). If null, it will be derived from xmlName.
 * @returns {import('@translator').NodeTranslatorConfig} The attribute handler config with xmlName, sdName, encode, and decode functions.
 */
export declare function createSingleBooleanPropertyHandler(xmlName: any, sdName?: null): {
    xmlName: any;
    sdNodeOrKeyName: null;
    encode: ({ nodes }: {
        nodes: any;
    }) => boolean | undefined;
    decode: ({ node }: {
        node: any;
    }) => {
        attributes: {
            'w:val'?: undefined;
        };
    } | {
        attributes: {
            'w:val': string;
        };
    } | undefined;
};
/**
 * Strict ST_OnOff parser for core-4 toggle properties.
 *
 * Returns:
 * - `true`      — ON (bare element or valid ON token).
 * - `false`     — OFF (valid OFF token).
 * - `undefined` — CLEAR (absent element or invalid token → treated as absent).
 *
 * Invalid tokens push a structured `INVALID_INLINE_TOKEN` diagnostic to the
 * centralized import-diagnostics collector when `property` is provided.
 *
 * @param {string|null|undefined} val The `w:val` attribute value, or null/undefined for bare element.
 * @param {string} [property] The property name for diagnostics (e.g., 'bold'). Omit to skip diagnostic collection.
 * @param {string} [xmlName] The XML element name for diagnostics (e.g., 'w:b'). Defaults to `w:<property>`.
 * @param {number} [importDiagnosticsCollectionId] Collection id returned by `startCollection`.
 * @returns {boolean|undefined}
 */
export declare function parseStrictStOnOff(val: any, property: any, xmlName: any, importDiagnosticsCollectionId: any): boolean | undefined;
/**
 * Creates a strict tri-state property handler for ST_OnOff elements (bold, italic, strike).
 *
 * Preserves the on/off/clear distinction:
 * - ON tokens (true, 1, on, absent w:val) → mark present with default attrs.
 * - OFF tokens (false, 0, off) → mark present with `value: '0'`.
 * - Invalid tokens → mark absent (CLEAR) + structured diagnostic pushed.
 * - Element absent → mark absent (CLEAR).
 *
 * Export produces canonical OOXML forms:
 * - ON → `<w:b/>` (bare element, no w:val).
 * - OFF → `<w:b w:val="0"/>` (canonical OFF token).
 * - CLEAR → no element emitted.
 *
 * @param {string} xmlName The XML element name (e.g., 'w:b').
 * @param {string|null} sdName The PM attribute name (e.g., 'bold'). Derived from xmlName if null.
 * @returns {import('@translator').NodeTranslatorConfig}
 */
export declare function createStrictTogglePropertyHandler(xmlName: any, sdName?: null): {
    xmlName: any;
    sdNodeOrKeyName: null;
    encode: ({ nodes, extraParams }: {
        nodes: any;
        extraParams: any;
    }) => boolean | undefined;
    decode: ({ node }: {
        node: any;
    }) => {
        attributes: {
            'w:val': string;
        };
    } | {
        attributes: {
            'w:val'?: undefined;
        };
    } | undefined;
};
/**
 * Helper to create property handlers for integer attributes (CT_DecimalNumber => w:val)
 * @param {string} xmlName The XML attribute name (with namespace).
 * @param {string|null} sdName The SuperDoc attribute name (without namespace). If null, it will be derived from xmlName.
 * @returns {import('@translator').NodeTranslatorConfig} The attribute handler config with xmlName, sdName, encode, and decode functions.
 */
export declare const createSingleIntegerPropertyHandler: (xmlName: any, sdName?: null) => {
    xmlName: any;
    sdNodeOrKeyName: null;
    encode: ({ nodes }: {
        nodes: any;
    }) => any;
    decode: ({ node }: {
        node: any;
    }) => {
        name: any;
        attributes: {
            [x: string]: any;
        };
    } | undefined;
};
/**
 * Helper to create property handlers for track changes attributes (CT_TrackChange => w:id, w:author, w:date, w:original)
 * @param {string} xmlName The XML attribute name (with namespace).
 * @param {string|null} sdName The SuperDoc attribute name (without namespace). If null, it will be derived from xmlName.
 * @param {Array} extraAttrs Additional attribute handlers to include.
 * @returns {import('@translator').NodeTranslatorConfig} The attribute handler config with xmlName, sdName, encode, and decode functions.
 */
export declare function createTrackChangesPropertyHandler(xmlName: any, sdName?: null, extraAttrs?: never[]): {
    xmlName: any;
    sdNodeOrKeyName: null;
    attributes: {
        xmlName: any;
        sdName: null;
        encode: (attributes: any) => any;
        decode: (attributes: any) => any;
    }[];
    encode: (_: any, encodedAttrs: any) => any;
    decode: ({ node }: {
        node: any;
    }) => any;
};
/**
 * Parses a measurement value, handling ECMA-376 percentage strings.
 *
 * Per ECMA-376 §17.18.90 (ST_TblWidth): when type="pct" and value contains "%",
 * it should be interpreted as a whole percentage point (e.g., "100%" = 100%).
 * Otherwise, percentages are in fiftieths (5000 = 100%).
 *
 * @param {any} value The raw value from w:w attribute
 * @param {string|undefined} type The type from w:type attribute
 * @returns {number|undefined} The parsed value, converted to fiftieths if needed
 */
export declare const parseMeasurementValue: (value: any, type: any) => number | undefined;
/**
 * Helper to create property handlers for measurement attributes (CT_TblWidth => w:w and w:type)
 * @param {string} xmlName The XML attribute name (with namespace).
 * @param {string|null} sdName The SuperDoc attribute name (without namespace). If null, it will be derived from xmlName.
 * @returns {import('@translator').NodeTranslatorConfig} The attribute handler config with xmlName, sdName, encode, and decode functions.
 */
export declare function createMeasurementPropertyHandler(xmlName: any, sdName?: null): {
    xmlName: any;
    sdNodeOrKeyName: null;
    attributes: {
        xmlName: any;
        sdName: null;
        encode: (attributes: any) => any;
        decode: (attributes: any) => any;
    }[];
    encode: (params: any, encodedAttrs: any) => any;
    decode: ({ node }: {
        node: any;
    }) => any;
};
/**
 * Helper to create property handlers for border attributes (CT_Border xml type)
 * @param {string} [xmlName] The XML element name (with namespace).
 * @param {string|null} [sdName] The SuperDoc attribute name (without namespace). If null, it will be derived from xmlName.
 * @returns {import('@translator').NodeTranslatorConfig} The border property handler config with xmlName, sdName, encode, and decode functions.
 */
export declare function createBorderPropertyHandler(xmlName: any, sdName?: null): {
    xmlName: any;
    sdNodeOrKeyName: null;
    attributes: {
        xmlName: any;
        sdName: null;
        encode: (attributes: any) => any;
        decode: (attributes: any) => any;
    }[];
    encode: (params: any, encodedAttrs: any) => any;
    decode: ({ node }: {
        node: any;
    }, context: any) => any;
};
/**
 * Helper to create simple attribute handlers with one-to-one mapping.
 * @param {string} [xmlName] The XML attribute name (with namespace).
 * @param {string|null} [sdName] The SuperDoc attribute name (without namespace). If null, it will be derived from xmlName.
 * @returns {import('@translator').AttrConfig} The attribute handler config with xmlName, sdName, encode, and decode functions.
 */
export declare const createAttributeHandler: (xmlName: any, sdName?: null, transformEncode?: null, transformDecode?: null) => {
    xmlName: any;
    sdName: null;
    encode: (attributes: any) => any;
    decode: (attributes: any) => any;
};
/**
 * Helper to create integer attribute handlers with parsing and stringifying.
 * @param {string} xmlName The XML attribute name (with namespace).
 * @param {string|null} sdName The SuperDoc attribute name (without namespace). If null, it will be derived from xmlName.
 * @returns {import('@translator').AttrConfig} The integer attribute handler config with xmlName, sdName, encode, and decode functions.
 */
export declare const createIntegerAttributeHandler: (xmlName: any, sdName?: null) => {
    xmlName: any;
    sdName: null;
    encode: (attributes: any) => any;
    decode: (attributes: any) => any;
};
/**
 * Helper to create boolean attribute handlers with parsing and stringifying.
 * @param {string} xmlName The XML attribute name (with namespace).
 * @param {string|null} sdName The SuperDoc attribute name (without namespace). If null, it will be derived from xmlName.
 * @returns {import('@translator').AttrConfig} The boolean attribute handler config with xmlName, sdName, encode, and decode functions.
 */
export declare const createBooleanAttributeHandler: (xmlName: any, sdName?: null) => {
    xmlName: any;
    sdName: null;
    encode: (attributes: any) => any;
    decode: (attributes: any) => any;
};
/**
 * Encodes properties of a node using provided translators and adds them to the attributes object.
 * @param {import('@translator').SCEncoderConfig} params The encoding parameters containing the nodes to process.
 * @param {object} [translatorsByXmlName] A mapping of XML names to their corresponding translators.
 * @param {boolean} [asArray=false] If true, encodes attributes as an array of objects; otherwise, as a single object.
 * @returns {object|Array} The encoded attributes as an object or array based on the asArray flag.
 */
export declare function encodeProperties(params: any, translatorsByXmlName: any, asArray?: boolean): {};
/** Decodes properties from a given properties object using provided translators and adds them to the elements array.
 * @param {import('@translator').SCDecoderConfig} params The decodeing parameters containing the node to process.
 * @param {object} [translatorsBySdName] A mapping of SuperDoc names to their corresponding translators.
 * @param {object} [properties] The properties object containing attributes to be decoded.
 * @returns {Array} An array of decoded elements.
 */
export declare function decodeProperties(params: any, translatorsBySdName: any, properties: any): any[];
/**
 * Helper to encode properties by key (eg: w:style elements by styleId)
 * @param {string} xmlName The XML element name (with namespace).
 * @param {string} sdName The SuperDoc attribute name (without namespace).
 * @param {import('@translator').NodeTranslator} translator The node translator to use for encoding.
 * @param {import('@translator').SCEncoderConfig} params The encoding parameters containing the nodes to process.
 * @param {object} node The XML node containing the elements to encode.
 * @param {string} keyAttr The attribute name to use as the key in the resulting object.
 * @returns {object} The encoded properties as an object keyed by the specified attribute.
 */
export declare function encodePropertiesByKey(xmlName: any, sdName: any, translator: any, params: any, node: any, keyAttr: any): {};
/**
 * Helper to decode properties by key (eg: w:style elements by styleId)
 * @param {string} xmlName The XML element name (with namespace).
 * @param {string} sdName The SuperDoc attribute name (without namespace).
 * @param {import('@translator').NodeTranslator} translator The node translator to use for decoding.
 * @param {import('@translator').SCDecoderConfig} params The decoding parameters containing the node to process.
 * @param {object} attrs The attributes object containing the properties to decode.
 * @param {string} keyAttr The attribute name to use as the key in the resulting object.
 * @returns {Array} An array of decoded elements.
 */
export declare function decodePropertiesByKey(xmlName: any, sdName: any, translator: any, params: any, attrs: any): any[];
/**
 * Helper to create property handlers for nested properties (eg: w:tcBorders => borders)
 * @param {string} xmlName The XML element name (with namespace).
 * @param {string} sdName The SuperDoc attribute name (without namespace).
 * @param {import('@translator').NodeTranslator[]} propertyTranslators An array of property translators to handle nested properties.
 * @param {object} [defaultEncodedAttrs={}] Optional default attributes to include during encoding.
 * @param {import('@translator').AttrConfig[]} [attributeHandlers=[]] Optional additional attribute handlers for the nested element.
 * @returns {import('@translator').NodeTranslatorConfig} The nested property handler config with xmlName, sdName, encode, and decode functions.
 */
export declare function createNestedPropertiesTranslator(xmlName: any, sdName: any, propertyTranslators: any, defaultEncodedAttrs?: {}, attributeHandlers?: never[]): {
    xmlName: any;
    sdNodeOrKeyName: any;
    type: "node";
    attributes: never[];
    encode: (params: any, encodedAttrs: any) => any;
    decode: (params: any) => any;
};
/**
 * Helper to create property handlers for nested array properties (eg: w:tabs => w:tab)
 * @param {string} xmlName The XML element name (with namespace).
 * @param {string|null} sdName The SuperDoc attribute name (without namespace). If null, it will be derived from xmlName.
 * @param {import('@translator').NodeTranslatorConfig[]} propertyTranslators An array of property translators to handle nested properties.
 * @returns {import('@translator').NodeTranslatorConfig} The nested array property handler config with xmlName, sdName, encode, and decode functions.
 */
export declare function createNestedArrayPropertyHandler(xmlName: any, sdName: null | undefined, propertyTranslators: any, extraParamsForDecode?: {}): {
    xmlName: any;
    sdNodeOrKeyName: null;
    attributes: never[];
    encode: (params: any) => {};
    decode: (params: any) => {
        name: any;
        attributes: {};
        elements: any[];
    } | undefined;
};
/**
 * Parses a string value to determine its boolean representation.
 * Considers '1' and 'true' (case-sensitive) as true; all other values are false.
 * @param {string} value The string value to parse.
 * @returns {boolean|undefined} The boolean representation of the input string, or undefined if the input is null or undefined.
 */
export declare const parseBoolean: (value: any) => boolean | undefined;
/**
 * Converts a boolean value to its string representation.
 * Returns '1' for true and '0' for false.
 * @param {boolean} value The boolean value to convert.
 * @returns {string|undefined} The string representation of the boolean, or undefined if the input is null or undefined.
 */
export declare const booleanToString: (value: any) => "0" | "1" | undefined;
/**
 * Parses a value to an integer.
 * Returns undefined if the value is undefined, null, or cannot be parsed to a valid integer.
 * @param {any} value The value to parse.
 * @returns {number|undefined} The parsed integer or undefined.
 */
export declare const parseInteger: (value: any) => number | undefined;
/**
 * Converts a value to an integer string.
 * Returns undefined if the value is undefined, null, or cannot be parsed to a valid integer.
 * @param {any} value The value to convert.
 * @returns {string|undefined} The integer string or undefined.
 */
export declare const integerToString: (value: any) => string | undefined;
//# sourceMappingURL=utils.d.ts.map