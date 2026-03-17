import { Plugin } from '../../../../../../node_modules/.pnpm/prosemirror-state@1.4.4/node_modules/prosemirror-state/dist/index.js';
import { DecorationSet } from '../../../../../../node_modules/.pnpm/prosemirror-view@1.41.5/node_modules/prosemirror-view/dist/index.js';
/**
 * Creates a ProseMirror plugin for managing anchored image positioning
 * @category Helper
 * @param {Object} params - Plugin parameters
 * @param {Object} params.editor - Editor instance
 * @returns {Plugin} ProseMirror plugin for image positioning
 * @example
 * const plugin = ImagePositionPlugin({ editor });
 * @note Handles anchored images with text wrapping
 * @note Integrates with pagination for proper page positioning
 * @note Creates placeholder decorations for absolute positioned images
 */
export declare const ImagePositionPlugin: ({ editor }: {
    editor: any;
}) => Plugin<DecorationSet>;
//# sourceMappingURL=imagePositionPlugin.d.ts.map