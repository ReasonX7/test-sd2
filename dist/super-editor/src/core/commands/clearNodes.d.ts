/**
 * Normalize nodes to the default node (paragraph by default).
 * This may be helpful before applying a new node type.
 *
 * The paragraph is the default node because
 * it has the highest priority (priority: 1000) and it's loaded first.
 */
export declare const clearNodes: () => ({ state, tr, dispatch }: {
    state: any;
    tr: any;
    dispatch: any;
}) => boolean;
//# sourceMappingURL=clearNodes.d.ts.map