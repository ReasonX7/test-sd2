/**
 * Inserts content at the specified position.
 * - Bare strings with newlines → insertText (keeps literal \n)
 * - HTML-looking strings → parse and replaceWith
 * - Arrays of strings / {text} objects → insertText
 *
 * @param {import("prosemirror-model").ResolvedPos|number|{from:number,to:number}} position
 * @param {string|Array<string|{text?:string}>|ProseMirrorNode|ProseMirrorFragment} value
 * @param {Object} options
 * @param {boolean} [options.asText=false] - Force literal text insertion, bypassing HTML parsing
 * @param {boolean} [options.updateSelection=true] - Move cursor to end of inserted content
 * @param {boolean} [options.applyInputRules=false] - Trigger input rules after insertion
 * @param {boolean} [options.applyPasteRules=false] - Trigger paste rules after insertion
 * @param {Object} [options.parseOptions] - ProseMirror DOMParser options
 * @returns {boolean}
 */
export declare const insertContentAt: (position: any, value: any, options: any) => ({ tr, dispatch, editor }: {
    tr: any;
    dispatch: any;
    editor: any;
}) => boolean;
//# sourceMappingURL=insertContentAt.d.ts.map