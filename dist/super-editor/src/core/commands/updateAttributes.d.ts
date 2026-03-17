/**
 * Update attributes of a node or mark.
 * @param {import('@tiptap/core').NodeType | import('@tiptap/core').MarkType | string} typeOrName - The type or name of the node/mark.
 * @param {Record<string, any>} attrs - Attributes to apply. Supports dot notation for nested properties.
 * @returns {(params: { tr: import('prosemirror-state').Transaction, state: import('prosemirror-state').EditorState, dispatch?: (tr: import('prosemirror-state').Transaction) => void }) => boolean}
 */
export declare const updateAttributes: (typeOrName: any, attrs?: {}) => ({ tr, state, dispatch }: {
    tr: any;
    state: any;
    dispatch: any;
}) => boolean;
//# sourceMappingURL=updateAttributes.d.ts.map