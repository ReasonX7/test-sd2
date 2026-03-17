/**
 * Remove list numbering from the paragraph at a specific position.
 *
 * Unlike cursor-driven removeNumbering commands, this operation is explicit
 * and ignores caret/empty-line guards.
 *
 * @param {{ pos: number }} options
 * @returns {import('./types/index').Command}
 */
export declare const exitListItemAt: ({ pos }: {
    pos: any;
}) => ({ state, tr, editor, dispatch }: {
    state: any;
    tr: any;
    editor: any;
    dispatch: any;
}) => boolean;
//# sourceMappingURL=exitListItemAt.d.ts.map