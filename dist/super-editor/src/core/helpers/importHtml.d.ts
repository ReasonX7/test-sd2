/**
 * @typedef {import('./catchAllSchema').UnsupportedContentItem} UnsupportedContentItem
 */
/**
 * Create a document from HTML content
 * @param {string} content - HTML content
 * @param {Object} editor - Editor instance
 * @param {Object} [options={}] - Import options
 * @param {Document | null} [options.document] - Optional Document instance for Node environments (e.g. JSDOM)
 * @param {boolean} [options.isImport] - Whether this is an import operation
 * @param {((items: UnsupportedContentItem[]) => void) | null} [options.onUnsupportedContent] - Callback invoked with unsupported items
 * @param {boolean} [options.warnOnUnsupportedContent] - When true and no callback is provided, emits console.warn
 * @returns {Object} Document node
 */
export declare function createDocFromHTML(content: any, editor: any, options?: {}): import('../../../../../node_modules/.pnpm/prosemirror-model@1.25.4/node_modules/prosemirror-model/dist/index.js').Node;
//# sourceMappingURL=importHtml.d.ts.map