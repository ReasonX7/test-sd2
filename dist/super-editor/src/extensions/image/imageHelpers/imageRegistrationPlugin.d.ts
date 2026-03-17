import { Plugin } from '../../../../../../node_modules/.pnpm/prosemirror-state@1.4.4/node_modules/prosemirror-state/dist/index.js';
import { DecorationSet } from '../../../../../../node_modules/.pnpm/prosemirror-view@1.41.5/node_modules/prosemirror-view/dist/index.js';
/**
 * Determines whether an image node still needs to go through the registration flow.
 *
 * Images are considered already registered (returns false) if:
 * - src starts with 'word/media' (already in DOCX media folder)
 * - src is a data URI with an rId (already has a relationship ID for export)
 *
 * @param {import('prosemirror-model').Node} node
 * @returns {boolean}
 */
export declare const needsImageRegistration: (node: any) => boolean;
export declare const ImageRegistrationPlugin: ({ editor }: {
    editor: any;
}) => Plugin<{
    set: DecorationSet;
}>;
/**
 * Handles the node path for image registration.
 *
 * @param {Array} foundImages - Array of found image nodes with their positions and IDs.
 * @param {Object} editor - The editor instance.
 * @param {import('prosemirror-state').EditorState} state - The current editor state.
 * @returns {import('prosemirror-state').Transaction} - The updated transaction with image nodes updated with registered paths and IDs.
 */
export declare const handleNodePath: (foundImages: any, editor: any, state: any) => any;
export declare const findPlaceholder: (state: any, id: any) => any;
export declare const removeImagePlaceholder: (state: any, tr: any, id: any) => any;
export declare const addImagePlaceholder: (state: any, tr: any, id: any, pos: any) => any;
export declare const getImageRegistrationMetaType: (tr: any) => any;
//# sourceMappingURL=imageRegistrationPlugin.d.ts.map