export declare const DEFAULT_COLUMN_WIDTH_PX = 100;
/**
 * Normalize a width value expressed in twips (string or number).
 * Returns null when the value is not a positive number.
 * @param {number|string|null|undefined} value
 * @returns {number|null}
 */
export declare const normalizeTwipWidth: (value: any) => any;
/**
 * Pull the editor schema default column width when available.
 * Falls back to DEFAULT_COLUMN_WIDTH_PX when not present or invalid.
 * @param {import('@translator').SCDecoderConfig} params
 * @returns {number}
 */
export declare const getSchemaDefaultColumnWidthPx: (params: any) => any;
/**
 * Inspect the table node for a configured table width.
 * Supports direct attrs.tableWidth.width (pixels) or tableProperties.tableWidth (twips) values.
 * Only 'auto' and 'dxa' types are translated from twips to pixels.
 * @param {import('@translator').SCDecoderConfig} params
 * @returns {number|null}
 */
export declare const getTableWidthPx: (params: any) => number | null | undefined;
/**
 * Determine a fallback column width in twips using schema defaults or table width.
 * @param {import('@translator').SCDecoderConfig} params
 * @param {number} totalColumns
 * @param {number} cellMinWidthTwips
 * @returns {number}
 */
export declare const resolveFallbackColumnWidthTwips: (params: any, totalColumns: any, cellMinWidthTwips: any) => number;
//# sourceMappingURL=tblGrid-helpers.d.ts.map