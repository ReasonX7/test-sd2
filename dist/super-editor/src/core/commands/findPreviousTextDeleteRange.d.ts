/**
 * Scans backward from `cursorPos` to `minPos` for the nearest text character
 * and returns the range needed to delete it.
 *
 * @param {import('prosemirror-model').Node} doc
 * @param {number} cursorPos - Position to start scanning backward from.
 * @param {number} minPos    - Earliest position to consider (e.g. paragraph start).
 * @returns {{ from: number, to: number } | null}
 */
export declare const findPreviousTextDeleteRange: (doc: any, cursorPos: any, minPos: any) => {
    from: number;
    to: any;
} | null;
//# sourceMappingURL=findPreviousTextDeleteRange.d.ts.map