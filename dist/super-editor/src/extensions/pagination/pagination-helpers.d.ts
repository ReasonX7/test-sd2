import { PluginKey } from '../../../../../node_modules/.pnpm/prosemirror-state@1.4.4/node_modules/prosemirror-state/dist/index.js';
import { Editor as SuperEditor } from '../../core/Editor';
export declare const PaginationPluginKey: PluginKey<any>;
/**
 * Initialize the pagination data for the editor
 * This will fetch the header and footer data from the converter and calculate their height
 * @param {SuperEditor} editor The editor instance
 * @returns {Object} The data for the headers and footers
 */
export declare const initPaginationData: (editor: any) => Promise<{
    headers: {};
    footers: {};
} | undefined>;
/**
 * Creates a header or footer editor instance.
 *
 * This function creates a ProseMirror editor configured for header/footer editing
 * with proper styling, dimensions, and page number context.
 *
 * @param {Object} params - Configuration parameters
 * @param {Editor} params.editor - The parent editor instance. Required.
 * @param {Object} params.data - The ProseMirror document data for the header/footer. Required.
 * @param {HTMLElement} params.editorContainer - The container element to mount the editor. Required.
 * @param {HTMLElement} [params.editorHost] - The host element for the editor (optional, for sibling architecture).
 * @param {string} [params.sectionId] - The section relationship ID for tracking.
 * @param {('header'|'footer')} [params.type] - The type of section being edited.
 * @param {number} [params.availableWidth] - The width of the editing region in pixels. Must be positive.
 * @param {number} [params.availableHeight] - The height of the editing region in pixels. Must be positive.
 * @param {number} [params.currentPageNumber] - The current page number for PAGE field resolution. Must be a positive integer.
 * @param {number} [params.totalPageCount] - The total page count for NUMPAGES field resolution. Must be a positive integer.
 * @returns {Editor} The created header/footer editor instance
 *
 * @throws {TypeError} If required parameters are missing or have invalid types
 * @throws {RangeError} If numeric parameters are out of valid range
 */
export declare const createHeaderFooterEditor: ({ editor, data, editorContainer, editorHost, sectionId, type, availableWidth, availableHeight, currentPageNumber, totalPageCount, }: {
    editor: any;
    data: any;
    editorContainer: any;
    editorHost: any;
    sectionId: any;
    type: any;
    availableWidth: any;
    availableHeight: any;
    currentPageNumber: any;
    totalPageCount: any;
}) => SuperEditor;
export declare const broadcastEditorEvents: (editor: any, sectionEditor: any) => void;
export declare const toggleHeaderFooterEditMode: ({ editor, focusedSectionEditor, isEditMode, documentMode }: {
    editor: any;
    focusedSectionEditor: any;
    isEditMode: any;
    documentMode: any;
}) => void;
/**
 * Handle header/footer data updates.
 * Updates converter storage and syncs to Yjs via the parts publisher.
 */
export declare const onHeaderFooterDataUpdate: ({ editor, transaction }: {
    editor: any;
    transaction: any;
}, mainEditor: any, sectionId: any, type: any) => void;
//# sourceMappingURL=pagination-helpers.d.ts.map