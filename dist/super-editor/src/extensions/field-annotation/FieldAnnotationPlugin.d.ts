import { Plugin } from '../../../../../node_modules/.pnpm/prosemirror-state@1.4.4/node_modules/prosemirror-state/dist/index.js';
/**
 * Creates a ProseMirror plugin for managing field annotations.
 * Handles drag-and-drop, paste operations, and automatically removes marks from field annotations.
 * @param {Object} [options={}] - Plugin configuration options
 * @param {Object} options.editor - Editor instance
 * @param {string} options.annotationClass - CSS class name for annotation elements
 * @param {Function} [options.handleDropOutside] - Optional custom handler for drops outside the editor
 * @returns {Plugin} ProseMirror plugin for field annotations
 * @example
 * const plugin = FieldAnnotationPlugin({ editor, annotationClass: 'field-annotation' });
 */
export declare const FieldAnnotationPlugin: (options?: {}) => Plugin<null>;
//# sourceMappingURL=FieldAnnotationPlugin.d.ts.map