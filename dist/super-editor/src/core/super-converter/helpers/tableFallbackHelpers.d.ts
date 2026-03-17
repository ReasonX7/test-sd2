export declare const DEFAULT_PAGE_WIDTH_TWIPS = 12240;
export declare const DEFAULT_PAGE_MARGIN_TWIPS = 1440;
export declare const DEFAULT_CONTENT_WIDTH_TWIPS: number;
export declare const MIN_COLUMN_WIDTH_TWIPS: number | undefined;
export declare const pctToPercent: (value: any) => number | null;
export declare const resolveContentWidthTwips: () => number;
export declare const resolveMeasurementWidthPx: (measurement: any) => number | null | undefined;
export declare const countColumnsInRow: (row: any) => any;
/**
 * Build fallback grid and column widths when grid columns are missing.
 * @param {object} params
 * @param {Partial<import('@translator').SCDecoderConfig>} params.params
 * @param {Array} params.rows
 * @param {{ width?: number|null }} [params.tableWidth]
 * @param {{ value?: number, type?: string }} [params.tableWidthMeasurement]
 * @returns {{ grid: Array<{ col: number }>, columnWidths: number[] } | null}
 */
export declare const buildFallbackGridForTable: ({ params, rows, tableWidth, tableWidthMeasurement }: {
    params: any;
    rows: any;
    tableWidth: any;
    tableWidthMeasurement: any;
}) => {
    grid: {
        col: number;
    }[];
    columnWidths: any[];
} | null;
//# sourceMappingURL=tableFallbackHelpers.d.ts.map