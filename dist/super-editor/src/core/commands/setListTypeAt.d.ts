/**
 * Set the list kind for a paragraph-based list item at a specific position.
 *
 * Uses deterministic semantics:
 * - `kind: "ordered"` -> default ordered numbering definition
 * - `kind: "bullet"` -> default bullet numbering definition
 *
 * @param {{ pos: number; kind: 'ordered' | 'bullet' }} options
 * @returns {import('./types/index').Command}
 */
export declare const setListTypeAt: ({ pos, kind }: {
    pos: any;
    kind: any;
}) => ({ state, tr, editor, dispatch }: {
    state: any;
    tr: any;
    editor: any;
    dispatch: any;
}) => boolean;
//# sourceMappingURL=setListTypeAt.d.ts.map