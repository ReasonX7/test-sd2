import { Plugin } from '../../../../node_modules/.pnpm/prosemirror-state@1.4.4/node_modules/prosemirror-state/dist/index.js';
export declare class InputRule {
    match: any;
    handler: any;
    constructor(config: any);
}
/**
 * Create an input rules plugin. When enabled, it will cause text
 * input that matches any of the given rules to trigger the rule’s
 * action.
 */
export declare const inputRulesPlugin: ({ editor, rules }: {
    editor: any;
    rules: any;
}) => Plugin<null>;
export declare function isWordHtml(html: any): boolean;
/**
 * Handle HTML paste events.
 *
 * @param {String} html The HTML string to be pasted.
 * @param {Editor} editor The editor instance.
 * @param {String} source HTML content source
 * @returns {Boolean} Returns true if the paste was handled.
 */
export declare function handleHtmlPaste(html: any, editor: any, source: any): boolean;
/**
 * Handle HTML content before it is inserted into the editor.
 * This function is used to clean and sanitize HTML content,
 * converting em units to pt and removing unnecessary tags.
 * @param {String} html The HTML string to be processed.
 * @param {Editor} editor The editor instance.
 * @returns {DocumentFragment} The processed HTML string.
 */
export declare function htmlHandler(html: any, editor: any, domDocument: any): any;
/**
 * Process the HTML string to convert em units to pt units in font-size
 *
 * @param {String} html The HTML string to be processed.
 * @returns {String} The processed HTML string with em units converted to pt units.
 */
export declare const convertEmToPt: (html: any) => any;
/**
 *  Cleans and sanitizes HTML content by removing unnecessary tags, entities, and extra whitespace.
 *
 * @param {String} html The HTML string to be processed.
 * @returns {String} The processed HTML string with em units converted to pt units.
 */
export declare function cleanHtmlUnnecessaryTags(html: any): any;
/**
 * Recursive function to sanitize HTML and remove forbidden tags.
 * @param {string} html The HTML string to be sanitized.
 * @param {string[]} forbiddenTags The list of forbidden tags to remove from the HTML.
 * @returns {DocumentFragment} The sanitized HTML as a DocumentFragment.
 */
export declare function sanitizeHtml(html: any, forbiddenTags: string[] | undefined, domDocument: any): any;
/**
 * Reusable paste-handling utility that replicates the logic formerly held only
 * inside the `inputRulesPlugin` paste handler. This allows other components
 * (e.g. context-menu items) to invoke the same paste logic without duplicating
 * code.
 *
 * @param {Object}   params
 * @param {Editor}   params.editor  The SuperEditor instance.
 * @param {View}     params.view    The ProseMirror view associated with the editor.
 * @param {String}   html           HTML clipboard content (may be empty).
 * @param {String}   [plainText]    Plain-text clipboard content (may be empty).
 * @returns {Boolean}               Whether the paste was handled.
 */
export declare function handleClipboardPaste({ editor, view }: {
    editor: any;
    view: any;
}, html: any, plainText: any): boolean;
//# sourceMappingURL=InputRule.d.ts.map