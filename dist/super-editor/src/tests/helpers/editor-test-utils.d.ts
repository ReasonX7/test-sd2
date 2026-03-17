import { Editor } from '../../core/Editor';
/**
 * Create a test editor with custom extensions and options
 * @param {Object} options - Editor configuration options
 * @param {Array} options.extensions - Array of extensions to include
 * @param {Object} options.content - Initial content for the editor
 * @param {Object} options.editorOptions - Additional editor options
 * @returns {Editor} Configured test editor instance
 */
export declare const createTestEditor: (options?: {}) => Editor;
/**
 * Create a minimal test editor with only specified extensions
 * @param {Array} extensions - Extensions to include
 * @param {Object} options - Additional options
 * @returns {Editor} Test editor instance
 */
export declare const createMinimalTestEditor: (extensions?: never[], options?: {}) => Editor;
/**
 * Create a test editor with docx mode and full extensions
 * @param {Object} options - Editor options
 * @returns {Editor} Test editor instance
 */
export declare const createDocxTestEditor: (options?: {}) => Editor;
/**
 * Helper to get node from editor state by type and position
 * @param {Editor} editor - Editor instance
 * @param {string} nodeType - Node type name
 * @param {number} pos - Position in document (default: 0 for first occurrence)
 * @returns {Node|null} Found node or null
 */
export declare const getNodeFromEditor: (editor: any, nodeType: any, pos?: number) => null;
/**
 * Helper to simulate user input in test editor
 * @param {Editor} editor - Editor instance
 * @param {string} text - Text to insert
 * @param {number} pos - Position to insert at (default: end of document)
 */
export declare const insertText: (editor: any, text: any, pos?: null) => void;
/**
 * Helper to create a transaction for testing
 * @param {Editor} editor - Editor instance
 * @returns {Transaction} New transaction
 */
export declare const createTransaction: (editor: any) => any;
/**
 * Helper to apply a transaction to test editor
 * @param {Editor} editor - Editor instance
 * @param {Transaction} tr - Transaction to apply
 */
export declare const applyTransaction: (editor: any, tr: any) => void;
/**
 * Helper to get editor JSON content for testing
 * @param {Editor} editor - Editor instance
 * @returns {Object} JSON representation of document
 */
export declare const getEditorJSON: (editor: any) => any;
/**
 * Helper to set editor content from JSON
 * @param {Editor} editor - Editor instance
 * @param {Object} content - JSON content to set
 */
export declare const setEditorContent: (editor: any, content: any) => void;
//# sourceMappingURL=editor-test-utils.d.ts.map