/**
 * Removes a paragraph that only contains an empty run when backspacing inside it.
 * Prevents deleting the only paragraph in the document.
 * @returns {import('@core/commands/types').Command}
 */
export declare const backspaceEmptyRunParagraph: () => ({ state, dispatch }: {
    state: any;
    dispatch: any;
}) => boolean;
//# sourceMappingURL=backspaceEmptyRunParagraph.d.ts.map