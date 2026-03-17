/**
 * Clean up lists that contain field annotations if there are annotations
 * being deleted.
 * @param {string[]} fieldsToDelete - Array of field IDs to delete.
 * @returns {function} A ProseMirror command function.
 */
export declare const cleanUpListsWithAnnotations: (fieldsToDelete?: never[]) => ({ dispatch, tr, state }: {
    dispatch: any;
    tr: any;
    state: any;
}) => boolean;
//# sourceMappingURL=cleanUpListsWithAnnotations.d.ts.map