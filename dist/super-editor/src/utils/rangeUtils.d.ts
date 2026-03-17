/**
 * Normalize and merge overlapping ranges within document bounds.
 *
 * - Clamps range endpoints to `[0, docSize]`.
 * - Drops empty/invalid ranges.
 * - Sorts and merges overlaps/touching ranges.
 *
 * @param {{ from: number, to: number }[]} ranges
 * @param {number} docSize
 * @returns {{ from: number, to: number }[]}
 */
export declare const mergeRanges: (ranges: any, docSize: any) => any[];
/**
 * Collect changed ranges using mapping maps from each transaction.
 *
 * This captures structural changes (insert/delete/replace) recorded by step maps.
 * Mark-only changes may not appear here.
 *
 * @param {import('prosemirror-state').Transaction[]} transactions
 * @param {number} docSize
 * @returns {{ from: number, to: number }[]}
 */
export declare const collectChangedRanges: (transactions: any, docSize: any) => any[];
/**
 * Remap ranges through a sequence of transactions to align with the final document.
 *
 * @param {{ from: number, to: number }[]} ranges
 * @param {import('prosemirror-state').Transaction[]} transactions
 * @param {number} docSize
 * @returns {{ from: number, to: number }[]}
 */
export declare const mapRangesThroughTransactions: (ranges: any, transactions: any, docSize: any) => any[];
/**
 * Collect changed ranges and map them through later transactions so they point
 * to positions in the final document. Optional extra ranges can be provided
 * and will be mapped through all transactions before merging.
 *
 * This unions:
 * - step ranges (captures mark-only changes)
 * - mapping-map ranges (captures structural changes)
 * - extra ranges (caller-provided)
 *
 * @param {import('prosemirror-state').Transaction[]} transactions
 * @param {number} docSize
 * @param {{ extraRanges?: { from: number, to: number }[] }=} options
 * @returns {{ from: number, to: number }[]}
 */
export declare const collectChangedRangesThroughTransactions: (transactions: any, docSize: any, options?: {}) => any[];
/**
 * Clamp a range to be within document bounds
 * @param {number} start - Start position
 * @param {number} end - End position
 * @param {number} docSize - Document size
 * @returns {[number, number]|null} Clamped [start, end] range, or null if range is invalid
 *
 * @description
 * Returns null when:
 * - The range is zero-length (start === end) after clamping
 * - The range is inverted (start > end) after clamping
 * - The range is completely outside document bounds
 *
 * Note: Zero-length ranges (point ranges) are considered invalid and will return null.
 * Use this function when you need ranges that span at least one position.
 *
 * @example
 * clampRange(10, 20, 100)   // => { start: 10, end: 20 } - valid range
 * clampRange(50, 50, 100)   // => null - zero-length range
 * clampRange(-10, 20, 100)  // => { start: 0, end: 20 } - start clamped to 0
 * clampRange(10, 150, 100)  // => { start: 10, end: 100 } - end clamped to docSize
 * clampRange(150, 200, 100) // => null - completely out of bounds
 */
export declare const clampRange: (start: any, end: any, docSize: any) => {
    start: number;
    end: number;
} | null;
//# sourceMappingURL=rangeUtils.d.ts.map