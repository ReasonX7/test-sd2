/**
 * Collect tracked changes intersecting the provided range.
 * When the range is collapsed, this returns changes spanning the cursor position.
 *
 * @param {Object} params
 * @param {import('prosemirror-state').EditorState} params.state
 * @param {number} params.from
 * @param {number} params.to
 * @returns {Array<Object>} Normalised tracked change descriptors
 */
export declare const collectTrackedChanges: ({ state, from, to }: {
    state: any;
    from: any;
    to: any;
}) => any[];
/**
 * Determine whether a tracked-change action is allowed for the given editor context.
 *
 * @param {Object} params
 * @param {import('../../core/Editor').Editor} params.editor
 * @param {'accept'|'reject'} params.action
 * @param {Array<Object>} params.trackedChanges
 * @returns {boolean}
 */
export declare const isTrackedChangeActionAllowed: ({ editor, action, trackedChanges }: {
    editor: any;
    action: any;
    trackedChanges: any;
}) => any;
/**
 * Derive tracked changes for a single position using metadata available in context menus.
 *
 * @param {Object} params
 * @param {import('prosemirror-state').EditorState} params.state
 * @param {number|null} params.pos
 * @param {string|null} params.trackedChangeId
 * @returns {Array<Object>}
 */
export declare const collectTrackedChangesForContext: ({ state, pos, trackedChangeId }: {
    state: any;
    pos: any;
    trackedChangeId: any;
}) => any[];
//# sourceMappingURL=permission-helpers.d.ts.map