/**
 * Command to insert content at the current selection or replace the current selection.
 * If contentType is specified in options, it will use the unified content processor to handle
 * 'html', 'markdown', 'text', or 'schema' content types. Otherwise, it will use the original
 * behavior for backward compatibility.
 *
 * @param {string|Object} value - The content to insert. Can be a string (for text/html/markdown)
 *                                or a ProseMirror JSON object (for schema).
 * @param {Object} [options={}] - Options for insertion.
 * @param {string} [options.contentType] - The type of content being inserted: 'html', 'markdown', 'text', or 'schema'.
 * @param {boolean} [options.parseOptions] - Additional options for parsing (if applicable).
 * @param {((items: Array<{tagName: string, outerHTML: string, count: number}>) => void) | null} [options.onUnsupportedContent] - Callback for unsupported HTML elements. Falls back to editor.options.onUnsupportedContent.
 * @param {boolean} [options.warnOnUnsupportedContent] - When true, emits console.warn for unsupported content. Falls back to editor.options.warnOnUnsupportedContent.
 * @returns {function} A command function that can be executed by the editor.
 */
export declare const insertContent: (value: any, options?: {}) => ({ tr, commands, editor }: {
    tr: any;
    commands: any;
    editor: any;
}) => any;
//# sourceMappingURL=insertContent.d.ts.map