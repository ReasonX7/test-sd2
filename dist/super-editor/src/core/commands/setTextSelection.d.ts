/**
 * Set the text selection to the provided `{ from, to }` positions.
 * Falls back to the current selection when the values are omitted and
 * clamps the positions to the document bounds.
 *
 * @param {{ from?: number, to?: number }} position
 * @returns {import('./types/index').Command}
 */
export declare const setTextSelection: ({ from, to }: {
    from: any;
    to: any;
}) => ({ state, dispatch, editor }: {
    state: any;
    dispatch: any;
    editor: any;
}) => boolean;
//# sourceMappingURL=setTextSelection.d.ts.map