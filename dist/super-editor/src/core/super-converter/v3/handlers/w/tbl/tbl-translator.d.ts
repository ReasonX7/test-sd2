import { NodeTranslator } from '../../../node-translator/index.js';
/**
 * Process the table borders
 * @param {Object[]} [rawBorders] The raw border properties from the `tableProperties` attribute
 * @returns {Record<string,unknown>}
 */
export declare function _processTableBorders(rawBorders: any): {};
/**
 * @typedef {{borders?: {}, name?: *, justification?: *, fonts?: {}, fontSize?: *, rowBorders?: {}, cellMargins?: {}, tableCellSpacing?: {value?: number, type?: string}}} TableStyles
 */
/**
 *
 * @param {string|null} tableStyleReference
 * @param {import('@translator').SCEncoderConfig} [params]
 * @returns {TableStyles|null}
 */
export declare function _getReferencedTableStyles(tableStyleReference: any, params: any): {} | null;
/**
 * Restore vertically merged cells from a table
 * @param {Object} table The table node
 * @param {Object} editorSchema The editor schema
 * @returns {Object} The table node with merged cells restored
 */
/** @type {import('@translator').NodeTranslatorConfig} */
export declare const config: {
    xmlName: string;
    sdNodeOrKeyName: string;
    type: "node";
    encode: (params: any, encodedAttrs: any) => {
        type: string;
        content: any[];
        attrs: any;
    };
    decode: (params: any, decodedAttrs: any) => {
        name: string;
        attributes: any;
        elements: any[];
    };
    attributes: {
        xmlName: any;
        sdName: null;
        encode: (attributes: any) => any;
        decode: (attributes: any) => any;
    }[];
};
/**
 * The NodeTranslator instance for the passthrough element.
 * @type {import('@translator').NodeTranslator}
 */
export declare const translator: Readonly<NodeTranslator>;
//# sourceMappingURL=tbl-translator.d.ts.map