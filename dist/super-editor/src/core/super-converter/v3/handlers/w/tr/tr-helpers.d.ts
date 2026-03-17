/**
 * Create a placeholder table cell used to preserve column layout for gridBefore/gridAfter gaps.
 * @param {number} gridWidth - Width of the column in pixels.
 * @param {string} reason - Placeholder reason flag stored in `__placeholder`.
 * @returns {{ type: 'tableCell', attrs: Object, content: Array }}
 */
export declare const createPlaceholderCell: (gridWidth: any, reason: any) => {
    type: string;
    attrs: {
        colspan: number;
        rowspan: number;
        colwidth: any[];
        __placeholder: any;
        borders: {
            top: {
                val: string;
                size: number;
            };
            right: {
                val: string;
                size: number;
            };
            bottom: {
                val: string;
                size: number;
            };
            left: {
                val: string;
                size: number;
            };
        };
    };
    content: {
        type: string;
        content: never[];
    }[];
};
/**
 * Consume row span counters while advancing across occupied columns.
 * @param {number[]} pendingRowSpans - Remaining span counts per column.
 * @param {number} startIndex - Column index to begin from.
 * @param {number} totalColumns - Maximum number of columns in the grid.
 * @returns {number} Column index after skipping all occupied slots.
 */
export declare const advancePastRowSpans: (pendingRowSpans: any, startIndex: any, totalColumns: any) => any;
/**
 * Fill gaps up to the requested column with placeholder cells, respecting active row spans.
 * @param {Object} params
 * @param {Array} params.content - Accumulator for encoded row content.
 * @param {number[]} params.pendingRowSpans - Remaining span counts per column.
 * @param {number} params.currentIndex - Column index to start filling from.
 * @param {number} params.targetIndex - Column index to stop before.
 * @param {number} params.totalColumns - Total columns available in the table grid.
 * @param {number[]} [params.gridColumnWidths] - Widths associated with each grid column.
 * @param {string} params.reason - Placeholder reason flag.
 * @returns {number} Updated column index after filling placeholders.
 */
export declare const fillPlaceholderColumns: ({ content, pendingRowSpans, currentIndex, targetIndex, totalColumns, gridColumnWidths, reason, }: {
    content: any;
    pendingRowSpans: any;
    currentIndex: any;
    targetIndex: any;
    totalColumns: any;
    gridColumnWidths: any;
    reason: any;
}) => any;
/**
 * Determine whether the given cell is one of the placeholder cells inserted during encoding.
 * @param {import('@translator').SCEncoderResult | undefined} cell
 * @returns {boolean}
 */
export declare const isPlaceholderCell: (cell: any) => boolean;
//# sourceMappingURL=tr-helpers.d.ts.map