/**
 * Compute a reference snapshot of how ParagraphNodeView resolves paragraph and marker styling.
 * This mirrors the logic used in the ProseMirror node view so layout-engine parity tests can
 * compare against the editor rendering pipeline.
 *
 * @param {import('@core/Editor').Editor} editor Editor instance with a PM view and converter data.
 * @param {import('prosemirror-model').Node} paragraphNode Paragraph node to inspect.
 * @param {number} pos Position before the paragraph node (same value provided by ProseMirror getPos()).
 */
export declare const computeParagraphReferenceSnapshot: (editor: any, paragraphNode: any, pos: any) => {
    paragraphProperties: {
        indent: any;
        spacing: any;
        tabStops: any;
        styleId: any;
        framePr: any;
        borders: any;
        shading: any;
        numberingProperties: any;
        justification: any;
    };
    cssFromPPr: {};
    list: null;
};
//# sourceMappingURL=paragraphReference.d.ts.map