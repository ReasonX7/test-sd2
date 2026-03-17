/**
 * Resolve the DOM element representing the visible editing surface for either flow or presentation editors.
 *
 * This function handles three scenarios:
 * 1. Editor IS a PresentationEditor - returns the visible layout surface (element property)
 * 2. Flow Editor with attached PresentationEditor - returns the presentation's visible surface
 * 3. Plain flow Editor - returns the ProseMirror view's DOM element
 *
 * @param {import('../Editor').Editor | import('../PresentationEditor').PresentationEditor} editor
 * @returns {HTMLElement|null}
 */
export declare function getEditorSurfaceElement(editor: any): any;
/**
 * Convert viewport coordinates into a position relative to the active editor surface.
 * Falls back to the current selection when explicit coordinates are unavailable.
 * @param {import('../Editor').Editor} editor
 * @param {{ clientX?: number, clientY?: number }} eventLocation
 * @returns {{ left: number, top: number } | null}
 */
export declare function getSurfaceRelativePoint(editor: any, eventLocation?: {}): {
    left: number | undefined;
    top: number | undefined;
} | null;
//# sourceMappingURL=editorSurface.d.ts.map