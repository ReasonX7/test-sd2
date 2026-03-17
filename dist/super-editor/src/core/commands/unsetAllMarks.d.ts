/**
 * Remove all marks in the current selection.
 *
 * We collect marks only from leaf/atom nodes (text nodes) and remove each
 * explicitly via `tr.removeMark(from, to, mark)`.  This avoids a ProseMirror
 * asymmetry: `RemoveMarkStep` strips marks from ALL inline nodes (including
 * non-atom containers like `run`), but its inverse `AddMarkStep` only adds
 * marks to atom nodes.  When a container carries a mark with different attrs
 * (e.g. textStyle with all-null attrs on a run node), undo would overwrite
 * the correct mark on the text node.  By scoping removal to leaf-node marks
 * only, the undo path restores the exact marks that were visible to the user.
 */
export declare const unsetAllMarks: () => ({ tr, dispatch, editor }: {
    tr: any;
    dispatch: any;
    editor: any;
}) => boolean;
//# sourceMappingURL=unsetAllMarks.d.ts.map