/**
 * Insert a list-item paragraph before/after a target list paragraph position.
 *
 * This command preserves numbering metadata (numId/ilvl) from the target item,
 * and always leaves marker rendering to the numbering plugin.
 *
 * @param {{ pos: number; position: 'before' | 'after'; text?: string; sdBlockId?: string; tracked?: boolean }} options
 * @returns {import('./types/index').Command}
 */
export declare const insertListItemAt: ({ pos, position, text, sdBlockId, tracked }: {
    pos: any;
    position: any;
    text?: string | undefined;
    sdBlockId: any;
    tracked: any;
}) => ({ state, dispatch }: {
    state: any;
    dispatch: any;
}) => boolean;
//# sourceMappingURL=insertListItemAt.d.ts.map