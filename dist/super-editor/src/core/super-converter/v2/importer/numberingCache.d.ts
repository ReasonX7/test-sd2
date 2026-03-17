/** Key used to store the numbering cache on the docx container. */
export declare const NUMBERING_CACHE_KEY = "numbering-cache";
/** Symbol used to memoize level lookups on abstract numbering elements. */
export declare const LEVELS_MAP_KEY: unique symbol;
/**
 * Build a cache of numbering relationships and definitions for faster lookups.
 * @param {DocxPackage | null | undefined} docx
 * @returns {NumberingCache}
 */
export declare const buildNumberingCache: (docx: any) => {
    numToAbstractId: Map<any, any>;
    abstractById: Map<any, any>;
    templateById: Map<any, any>;
    numToDefinition: Map<any, any>;
    numNodesById: Map<any, any>;
};
/**
 * Retrieve an existing numbering cache from the converter or build and store a new one.
 * @param {DocxPackage | null | undefined} docx
 * @param {Object} [converter] - The SuperConverter instance (preferred storage location)
 * @returns {NumberingCache}
 */
export declare const ensureNumberingCache: (docx: any, converter: any) => any;
/**
 * Get the numbering cache associated with the converter or docx package.
 * @param {Object} converterOrDocx - The SuperConverter instance or docx package
 * @returns {NumberingCache}
 */
export declare const getNumberingCache: (converterOrDocx: any) => any;
//# sourceMappingURL=numberingCache.d.ts.map