/**
 * Insert a table node at an absolute document position.
 *
 * Supports deterministic block id assignment and operation-scoped
 * tracked-change conversion via transaction meta.
 *
 * @param {{ pos: number; rows: number; columns: number; sdBlockId?: string; tracked?: boolean }} options
 * @returns {import('./types/index').Command}
 */
export declare const insertTableAt: ({ pos, rows, columns, sdBlockId, tracked }: {
    pos: any;
    rows: any;
    columns: any;
    sdBlockId: any;
    tracked: any;
}) => ({ state, dispatch }: {
    state: any;
    dispatch: any;
}) => boolean;
//# sourceMappingURL=insertTableAt.d.ts.map