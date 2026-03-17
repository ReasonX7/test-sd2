import { Plugin, PluginKey } from '../../../../../node_modules/.pnpm/prosemirror-state@1.4.4/node_modules/prosemirror-state/dist/index.js';
import { DecorationSet } from '../../../../../node_modules/.pnpm/prosemirror-view@1.41.5/node_modules/prosemirror-view/dist/index.js';
/**
 * Plugin key for accessing linked styles state
 */
export declare const LinkedStylesPluginKey: PluginKey<any>;
/**
 * Create the linked styles ProseMirror plugin
 * @category Helper
 * @param {Object} editor - The editor instance
 * @returns {Object} The linked styles plugin
 * @example
 * const plugin = createLinkedStylesPlugin(editor);
 * @note Only activates in docx mode with converter available
 * @note Generates decorations for visual style application
 */
export declare const createLinkedStylesPlugin: (editor: any) => Plugin<{
    styles?: undefined;
    decorations?: undefined;
} | {
    styles: any;
    decorations: DecorationSet;
}>;
//# sourceMappingURL=plugin.d.ts.map