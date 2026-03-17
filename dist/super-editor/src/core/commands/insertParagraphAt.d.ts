/**
 * Insert a paragraph node at an absolute document position.
 *
 * Supports optional seed text, deterministic block id assignment, and
 * operation-scoped tracked-change conversion via transaction meta.
 *
 * @param {{ pos: number; text?: string; sdBlockId?: string; paraId?: string; tracked?: boolean }} options
 * @returns {import('./types/index').Command}
 */
export declare const insertParagraphAt: ({ pos, text, sdBlockId, paraId, tracked }: {
    pos: any;
    text?: string | undefined;
    sdBlockId: any;
    paraId: any;
    tracked: any;
}) => ({ state, dispatch }: {
    state: any;
    dispatch: any;
}) => boolean;
//# sourceMappingURL=insertParagraphAt.d.ts.map