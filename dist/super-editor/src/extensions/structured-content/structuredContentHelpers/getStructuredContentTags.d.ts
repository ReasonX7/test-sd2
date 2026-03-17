/**
 * Get all structured content tags (inline and block) in the document
 * @category Helper
 * @param {import('prosemirror-state').EditorState} state Editor state
 * @returns {Array<{ node: import('prosemirror-model').Node, pos: number }>} All structured content nodes with positions
 * @example
 * const allTags = editor.helpers.getStructuredContentTags(editor.state)
 * console.log(`Found ${allTags.length} structured content elements`)
 */
export declare function getStructuredContentTags(state: any): any[];
//# sourceMappingURL=getStructuredContentTags.d.ts.map