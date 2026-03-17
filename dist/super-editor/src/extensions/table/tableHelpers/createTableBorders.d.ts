/**
 * Create table border configuration object
 * @private
 * @category Helper
 * @param {import("../table.js").TableBorderSpec} [borderSpec] - Border options
 * @returns {import("../table.js").TableBorders} Complete borders object for all sides
 * @example
 * // Using default values
 * const borders = createTableBorders()
 *
 * // Using custom values
 * const borders = createTableBorders({ size: 1, color: '#cccccc' })
 * @note Creates uniform borders for all sides including inside borders
 */
export declare const createTableBorders: (borderSpec?: {}) => {
    top: {};
    left: {};
    bottom: {};
    right: {};
    insideH: {};
    insideV: {};
};
//# sourceMappingURL=createTableBorders.d.ts.map