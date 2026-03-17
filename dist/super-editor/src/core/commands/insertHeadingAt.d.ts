/**
 * Insert a heading node at an absolute document position.
 *
 * Internally, headings are paragraph nodes with a heading styleId
 * (`Heading1` through `Heading6`) set on `paragraphProperties`.
 *
 * Supports optional seed text, deterministic block id assignment, and
 * operation-scoped tracked-change conversion via transaction meta.
 *
 * @param {{ pos: number; level: number; text?: string; sdBlockId?: string; paraId?: string; tracked?: boolean }} options
 * @returns {import('./types/index').Command}
 */
export declare const insertHeadingAt: ({ pos, level, text, sdBlockId, paraId, tracked }: {
    pos: any;
    level: any;
    text?: string | undefined;
    sdBlockId: any;
    paraId: any;
    tracked: any;
}) => ({ state, dispatch }: {
    state: any;
    dispatch: any;
}) => boolean;
//# sourceMappingURL=insertHeadingAt.d.ts.map