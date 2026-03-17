/**
 * Backspaces over an empty run to the left of the cursor, deleting the previous character instead.
 * Only triggers when inside a run positioned directly before an empty sibling run.
 * @returns {import('@core/commands/types').Command}
 */
export declare const backspaceSkipEmptyRun: () => ({ state, dispatch }: {
    state: any;
    dispatch: any;
}) => boolean;
//# sourceMappingURL=backspaceSkipEmptyRun.d.ts.map