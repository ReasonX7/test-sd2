/**
 * Create a ProseMirror document from Markdown content.
 *
 * Delegates to the AST-based conversion pipeline (remark-parse → mdast → PM JSON).
 * The old `marked` → HTML → HTML importer path is no longer used.
 *
 * @param {string} markdown - Markdown content
 * @param {import('../Editor').Editor} editor - Editor instance
 * @param {Object} [options={}] - Import options
 * @param {boolean} [options.isImport] - Whether this is an import operation
 * @param {Document | null} [options.document] - Optional DOM document (unused by AST path)
 * @param {((items: import('./catchAllSchema').UnsupportedContentItem[]) => void) | null} [options.onUnsupportedContent] - Callback for unsupported items
 * @param {boolean} [options.warnOnUnsupportedContent] - Emit console.warn for unsupported items
 * @returns {import('prosemirror-model').Node} Document node
 */
export declare function createDocFromMarkdown(markdown: any, editor: any, options?: {}): import('../../../../../node_modules/.pnpm/prosemirror-model@1.25.4/node_modules/prosemirror-model/dist/index.js').Node;
//# sourceMappingURL=importMarkdown.d.ts.map