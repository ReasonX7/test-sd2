/**
 * Remove comment by id
 *
 * @param {Object} param0
 * @param {string} param0.commentId The comment ID
 * @param {string} [param0.importedId] The imported comment ID
 * @param {import('prosemirror-state').EditorState} state The current editor state
 * @param {import('prosemirror-state').Transaction} tr The current transaction
 * @param {Function} param0.dispatch The dispatch function
 * @returns {boolean} True if any comment marks were removed
 */
export declare const removeCommentsById: ({ commentId, importedId, state, tr, dispatch }: {
    commentId: any;
    importedId: any;
    state: any;
    tr: any;
    dispatch: any;
}) => boolean;
/**
 * Get the positions of a comment by ID
 *
 * @param {String} commentId The comment ID
 * @param {String} [importedId] The imported comment ID
 * @param {import('prosemirror-model').Node} doc The prosemirror document
 * @returns {Array<{from:number,to:number,mark:Object}>} The positions and exact mark instances for the comment
 */
export declare const getCommentPositionsById: (commentId: any, doc: any, importedId: any) => any[];
/**
 * Resolve a comment by removing its mark(s) and inserting commentRangeStart/commentRangeEnd
 * anchor nodes around the same text ranges, so the comment becomes hidden but its anchors
 * are preserved for later export/re-import.
 *
 * @param {Object} param0
 * @param {string} param0.commentId The comment ID
 * @param {string} [param0.importedId] The imported comment ID
 * @param {import('prosemirror-state').EditorState} param0.state The current editor state
 * @param {import('prosemirror-state').Transaction} param0.tr The current transaction
 * @param {Function} param0.dispatch The dispatch function
 * @returns {boolean} True if the comment mark existed and was processed
 */
export declare const resolveCommentById: ({ commentId, importedId, state, tr, dispatch }: {
    commentId: any;
    importedId: any;
    state: any;
    tr: any;
    dispatch: any;
}) => boolean;
/**
 * Prepare comments for export by converting the marks back to commentRange nodes
 * This function handles both Word format (via commentsExtended.xml) and Google Docs format
 * (via nested comment ranges). For threaded comments from Google Docs, it maintains the
 * nested structure: Parent Start → Child Start → Content → Parent End → Child End
 *
 * @param {import('prosemirror-model').Node} doc The prosemirror document
 * @param {import('prosemirror-state').Transaction} tr The preparation transaction
 * @param {import('prosemirror-model').Schema} schema The editor schema
 * @param {Array[Object]} comments The comments to prepare (may contain parentCommentId relationships)
 * @returns {void}
 */
export declare const prepareCommentsForExport: (doc: any, tr: any, schema: any, comments?: never[]) => any;
/**
 * Generate the prepared comment attrs for export
 *
 * @param {Object} attrs The comment mark attributes
 * @returns {Object} The prepared comment attributes
 */
export declare const getPreparedComment: (attrs: any) => {
    'w:id': any;
    internal: any;
};
/**
 * Prepare comments for import by removing the commentRange nodes and replacing with marks
 *
 * @param {import('prosemirror-model').Node} doc The prosemirror document
 * @param {import('prosemirror-state').Transaction} tr The preparation transaction
 * @param {import('prosemirror-model').Schema} schema The editor schema
 * @returns {void}
 */
export declare const prepareCommentsForImport: (doc: any, tr: any, schema: any, converter: any) => void;
/**
 * Translate a list of before/after marks into a human-readable format we can
 * display in tracked change comments. This tells us what formatting changes
 * a suggester made
 *
 * @param {Object} attrs The tracked change node attributes. Contains before/after lists
 * @returns {String} The human-readable format of the changes
 */
export declare const translateFormatChangesToEnglish: (attrs?: {}) => string;
/**
 * Clamps an opacity value to the valid range [0, 1].
 * @param {number} value - The opacity value to clamp
 * @returns {number|null} The clamped value, or null if input is not a finite number
 */
export declare const clampOpacity: (value: any) => number | null;
/**
 * Applies an alpha/opacity value to a hex color string.
 * @param {string} color - Hex color in 3-digit (#abc) or 6-digit (#aabbcc) format
 * @param {number} opacity - Opacity value between 0 and 1
 * @returns {string} The color with alpha appended (e.g., #aabbcc44), or original color if invalid format
 */
export declare const applyAlphaToHex: (color: any, opacity: any) => any;
export declare const getHighlightColor: ({ activeThreadId, threadId, isInternal, editor }: {
    activeThreadId: any;
    threadId: any;
    isInternal: any;
    editor: any;
}) => any;
//# sourceMappingURL=comments-helpers.d.ts.map