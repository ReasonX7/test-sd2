/**
 * Deletes while skipping over an empty run to the right of the cursor.
 * When the cursor is at the end of a run and followed by an empty run, removes the next character beyond it.
 * @returns {import('@core/commands/types').Command}
 */
export declare const deleteSkipEmptyRun: () => ({ state, dispatch }: {
    state: any;
    dispatch: any;
}) => boolean;
//# sourceMappingURL=deleteSkipEmptyRun.d.ts.map