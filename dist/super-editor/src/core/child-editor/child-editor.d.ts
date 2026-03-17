import { Editor } from '../Editor';
/**
 * Creates a linked child editor based on the current editor.
 * This function checks if the current editor is already a child editor,
 * and if not, it creates a new editor instance with the specified options.
 * The new editor will have pagination disabled and will link to the parent editor's list definitions change handler.
 * @param {Editor} currentEditor - The current editor instance to link to.
 * @param {Object} [options={}] - Additional options to override the default editor options.
 * @returns {Editor} A new child editor instance linked to the current editor.
 */
export declare const createLinkedChildEditor: (currentEditor: any, options?: {}) => Editor | null;
//# sourceMappingURL=child-editor.d.ts.map