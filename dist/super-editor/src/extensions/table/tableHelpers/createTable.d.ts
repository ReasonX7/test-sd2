/**
 * Create a new table with specified dimensions
 * @private
 * @category Helper
 * @param {Object} schema - Editor schema
 * @param {number} rowsCount - Number of rows
 * @param {number} colsCount - Number of columns
 * @param {boolean} withHeaderRow - Create first row as header
 * @param {Object} [cellContent=null] - Initial cell content
 * @param {number[]} [columnWidths=null] - Array of pixel widths per column
 * @param {Object} [tableAttrsOverride=null] - Table attributes (tableStyleId, borders, tableProperties, etc.)
 * @returns {Object} Complete table node
 * @example
 * const table = createTable(schema, 3, 3, true)
 * @example
 * const table = createTable(schema, 2, 4, false, paragraphNode)
 * @example
 * const table = createTable(schema, 3, 3, false, null, [200, 100, 200])
 */
export declare const createTable: (schema: any, rowsCount: any, colsCount: any, withHeaderRow: any, cellContent?: null, columnWidths?: null, tableAttrsOverride?: null) => any;
//# sourceMappingURL=createTable.d.ts.map