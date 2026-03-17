/**
 * Deletes a single character in the run immediately after the cursor.
 * Keeps the run node intact and skips empty runs.
 * @returns {import('@core/commands/types').Command}
 */
export declare const deleteNextToRun: () => ({ state, tr, dispatch }: {
    state: any;
    tr: any;
    dispatch: any;
}) => boolean;
//# sourceMappingURL=deleteNextToRun.d.ts.map