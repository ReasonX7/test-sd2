/**
 * Updates the position of a comment in the editor.
 * @param {Object} param0 - The parameters for updating the comment position.
 * @param {Object} param0.allCommentPositions - The current positions of all comments.
 * @param {string} param0.threadId - The ID of the comment thread.
 * @param {number} param0.pos - The new position of the comment.
 * @param {DOMRect|Object} param0.currentBounds - The current bounds of the comment.
 * @param {Object} param0.node - The ProseMirror node representing the comment.
 */
export declare const updatePosition: ({ allCommentPositions, threadId, pos, currentBounds, node }: {
    allCommentPositions: any;
    threadId: any;
    pos: any;
    currentBounds: any;
    node: any;
}) => void;
//# sourceMappingURL=update-position.d.ts.map