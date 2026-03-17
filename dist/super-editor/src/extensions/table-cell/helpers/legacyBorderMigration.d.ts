/**
 * Detects the old `createCellBorders()` schema-default shape.
 * These borders have `{ size, color }` without a `val` property on every side.
 *
 * @param {Record<string, any> | null | undefined} borders
 * @returns {boolean}
 */
export declare function isLegacySchemaDefaultBorders(borders: any): boolean;
/**
 * Converts old px-based `attrs.borders` to OOXML format for `tableCellProperties.borders`.
 *
 * @param {Record<string, any>} borders - Old-format borders `{ top: { size, color, val? }, ... }`
 * @returns {Record<string, any>} OOXML-format borders `{ top: { val, size, space, color }, ... }`
 */
export declare function convertBordersToOoxmlFormat(borders: any): {};
//# sourceMappingURL=legacyBorderMigration.d.ts.map