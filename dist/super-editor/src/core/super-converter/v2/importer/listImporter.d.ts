import { normalizeLvlTextChar } from '@superdoc/common/list-numbering';
/**
 * Get the style tag from the style ID
 *
 * @param {string} styleId The style ID to search for
 * @param {Object} docx The docx data
 * @returns {Object} The style tag
 */
export declare function getStyleTagFromStyleId(styleId: any, docx: any): any;
export declare const getAbstractDefinition: (numId: any, docx: any, converter: any) => any;
export declare const generateListPath: (level: any, numId: any, styleId: any, levels: any, docx: any) => any[];
/**
 * Helper to get the list level definition tag for a specific list level
 * @param {string} numId The numId of the list
 * @param {string} level The level of the list
 * @param {Object} docx The docx data
 * @returns {Object} The list level definition tag start, numFmt, lvlText and lvlJc
 */
export declare const getListLevelDefinitionTag: (numId: any, level: any, pStyleId: any, docx: any) => any;
export declare function getDefinitionForLevel(data: any, level: any): any;
export declare const docxNumberingHelpers: {
    generateListPath: (level: any, numId: any, styleId: any, levels: any, docx: any) => any[];
    normalizeLvlTextChar: (lvlText?: string) => string | undefined;
};
export { normalizeLvlTextChar };
//# sourceMappingURL=listImporter.d.ts.map