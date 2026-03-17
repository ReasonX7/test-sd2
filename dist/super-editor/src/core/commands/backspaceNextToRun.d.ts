/**
 * Backspaces a single character when the cursor sits adjacent to a run boundary.
 * Deletes the last character of the previous run (or the previous sibling run) without removing the whole run node.
 * @returns {import('@core/commands/types').Command}
 */
export declare const backspaceNextToRun: () => ({ state, tr, dispatch }: {
    state: any;
    tr: any;
    dispatch: any;
}) => boolean;
//# sourceMappingURL=backspaceNextToRun.d.ts.map