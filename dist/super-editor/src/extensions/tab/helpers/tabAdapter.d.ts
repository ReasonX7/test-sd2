/**
 * Build a layout request for a given paragraph.
 * @param {import('prosemirror-model').Node} doc
 * @param {number} paragraphPos
 * @param {import('prosemirror-view').EditorView} view
 * @param {any} helpers
 * @param {number} revision
 * @param {number} [paragraphWidthOverride]
 * @returns {import('../types').LayoutRequest|null}
 */
export declare function createLayoutRequest(doc: any, paragraphPos: any, view: any, helpers: any, revision: any, paragraphWidthOverride: any): {
    paragraphId: string;
    revision: any;
    paragraphWidth: any;
    defaultTabDistance: number;
    defaultLineLength: number;
    indents: {
        left: number;
        right: number;
        firstLine: number;
        hanging: number;
    };
    tabStops: any[];
    spans: any[];
    indentWidth: any;
    paragraphNode: any;
} | null;
/**
 * Compute tab layouts for a layout request using either provided measurement callbacks or ProseMirror view.
 * @param {import('../types').LayoutRequest} request
 * @param {{ measureText?: (spanId:string, text:string)=>number }} [measurement]
 * @param {import('prosemirror-view').EditorView} [view]
 * @returns {import('../types').LayoutResult}
 */
export declare function calculateTabLayout(request: any, measurement: any, view: any): {
    paragraphId: any;
    revision: any;
    tabs: {};
};
/**
 * Convert layout results to ProseMirror decorations (editor-surface consumer).
 * @param {import('../types').LayoutResult} result
 * @param {import('prosemirror-model').Node} paragraph
 * @param {number} paragraphPos // position before paragraph
 * @returns {Decoration[]}
 */
export declare function applyLayoutResult(result: any, paragraph: any, paragraphPos: any): any[];
//# sourceMappingURL=tabAdapter.d.ts.map