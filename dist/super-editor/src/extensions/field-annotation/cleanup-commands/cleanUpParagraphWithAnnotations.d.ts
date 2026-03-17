/**
 * Clean up paragraphs that contain field annotations marked for deletion.
 * If a paragraph has only one field annotation and no other content,
 * it will be deleted.
 * @param {string[]} fieldsToDelete - Array of field IDs to delete.
 * @returns {function} A ProseMirror command function.
 */
export declare const cleanUpParagraphWithAnnotations: (fieldsToDelete?: never[]) => ({ dispatch, tr, state }: {
    dispatch: any;
    tr: any;
    state: any;
}) => boolean;
//# sourceMappingURL=cleanUpParagraphWithAnnotations.d.ts.map