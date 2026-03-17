/**
 * Get structured content tag(s) by ID
 * @category Helper
 * @param {string | string[]} idOrIds Single ID or array of IDs to find
 * @param {import('prosemirror-state').EditorState} state Editor state
 * @returns {Array<{ node: import('prosemirror-model').Node, pos: number }>} Matching structured content nodes
 * @example
 * const field = editor.helpers.getStructuredContentTagsById('field-123', editor.state)
 * if (field.length) console.log('Found field:', field[0].node.attrs)
 */
export declare function getStructuredContentTagsById(idOrIds: any, state: any): any[];
//# sourceMappingURL=getStructuredContentTagsById.d.ts.map