/**
 * Resolve which identity should be used when mutating comment marks/anchors.
 *
 * Resolution order:
 * 1) canonical ID (commentId)
 * 2) imported ID fallback (only if canonical has no targets)
 *
 * @param {import('prosemirror-model').Node} doc - The ProseMirror document to search
 * @param {Object} ids - Comment identifiers to resolve
 * @param {string} [ids.commentId] - Canonical comment ID
 * @param {string} [ids.importedId] - Imported comment ID (used as fallback)
 * @returns {{ status: 'resolved', strategy: 'canonical' | 'imported-fallback', matchId: string, canonicalId: string | null, fallbackImportedId: string | null } | { status: 'unresolved', reason: 'missing-identifiers' | 'no-targets' } | { status: 'ambiguous', reason: 'multiple-comment-ids' | 'canonical-mismatch', matchId: string }}
 */
export declare const resolveCommentIdentity: (doc: any, { commentId, importedId }: {
    commentId: any;
    importedId: any;
}) => {
    status: string;
    reason: string;
    strategy?: undefined;
    matchId?: undefined;
    canonicalId?: undefined;
    fallbackImportedId?: undefined;
} | {
    status: string;
    strategy: string;
    matchId: string;
    canonicalId: string;
    fallbackImportedId: string | null;
    reason?: undefined;
} | {
    status: string;
    reason: string;
    matchId: string;
    strategy?: undefined;
    canonicalId?: undefined;
    fallbackImportedId?: undefined;
} | {
    status: string;
    strategy: string;
    matchId: string;
    canonicalId: string | null;
    fallbackImportedId: string;
    reason?: undefined;
};
/**
 * Collect all inline-node segments that carry a comment mark matching the resolved identity.
 *
 * @param {import('prosemirror-model').Node} doc - The ProseMirror document
 * @param {ReturnType<typeof resolveCommentIdentity>} identity - A resolved identity from {@link resolveCommentIdentity}
 * @returns {Array<{ from: number, to: number, attrs: Object, mark: Object }>} Mark segments, empty when identity is not resolved
 */
export declare const collectCommentMarkSegments: (doc: any, identity: any) => any[];
/**
 * Collect commentRangeStart/commentRangeEnd anchor nodes matching the resolved identity.
 *
 * @param {import('prosemirror-model').Node} doc - The ProseMirror document
 * @param {ReturnType<typeof resolveCommentIdentity>} identity - A resolved identity from {@link resolveCommentIdentity}
 * @returns {Array<{ pos: number, typeName: string, attrs: Object }>} Anchor nodes, empty when identity is not resolved
 */
export declare const collectCommentAnchorNodes: (doc: any, identity: any) => any[];
/**
 * Find the paired commentRangeStart/commentRangeEnd positions for a resolved identity.
 *
 * @param {import('prosemirror-model').Node} doc - The ProseMirror document
 * @param {ReturnType<typeof resolveCommentIdentity>} identity - A resolved identity from {@link resolveCommentIdentity}
 * @returns {{ startPos: number, endPos: number, startAttrs: Object } | null} Range positions, or null when anchors are missing/incomplete
 */
export declare const collectCommentRangeAnchors: (doc: any, identity: any) => {
    startPos: never;
    endPos: never;
    startAttrs: {
        'w:id': any;
    };
} | null;
//# sourceMappingURL=comment-target-resolver.d.ts.map