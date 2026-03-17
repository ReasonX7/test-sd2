export declare const PERMISSIONS: Readonly<{
    RESOLVE_OWN: "RESOLVE_OWN";
    RESOLVE_OTHER: "RESOLVE_OTHER";
    REJECT_OWN: "REJECT_OWN";
    REJECT_OTHER: "REJECT_OTHER";
    COMMENTS_OVERFLOW_OWN: "COMMENTS_OVERFLOW";
    COMMENTS_OVERFLOW_OTHER: "COMMENTS_OVERFLOW_OTHER";
    COMMENTS_DELETE_OWN: "COMMENTS_DELETE_OWN";
    COMMENTS_DELETE_OTHER: "COMMENTS_DELETE_OTHER";
    UPLOAD_VERSION: "UPLOAD_VERSION";
    VERSION_HISTORY: "VERSION_HISTORY";
}>;
/**
 * Check if a role is allowed to perform a permission
 *
 * @param {String} permission The permission to check
 * @param {String} role The role to check
 * @param {Boolean} isInternal The internal/external flag
 * @param {Object} [context] Optional context used by the permission resolver
 * @param {Object} [context.comment] The comment/tracked change being evaluated
 * @param {Object} [context.superdoc] The superdoc instance
 * @param {Object} [context.currentUser] The active user object performing the action
 * @param {Function} [context.permissionResolver] Explicit resolver override
 * @param {Object} [context.trackedChange] Tracked change metadata (for tracked-change permissions)
 * @returns {Boolean} True if the role is allowed to perform the permission
 */
export declare const isAllowed: (permission: any, role: any, isInternal: any, context?: {}) => any;
//# sourceMappingURL=permissions.d.ts.map