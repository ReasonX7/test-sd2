/**
 * Splits a run node at the current selection into two paragraphs.
 * @returns {import('@core/commands/types').Command}
 */
export declare const splitRunToParagraph: () => (props: any) => boolean;
/**
 * Minimal copy of ProseMirror splitBlock logic that tolerates splitting runs.
 * Enhanced to preserve paragraph attributes and apply style-based marks.
 * @param {import('prosemirror-state').EditorState} state
 * @param {(tr: import('prosemirror-state').Transaction) => void} dispatch
 * @param {Object} [editor]
 */
export declare function splitBlockPatch(state: any, dispatch: any, editor: any): boolean;
/**
 * Splits the current run node into two sibling runs at the cursor position.
 * @returns {import('@core/commands/types').Command}
 */
export declare const splitRunAtCursor: () => (props: any) => boolean;
//# sourceMappingURL=split-run.d.ts.map