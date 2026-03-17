export declare const createDocumentJson: (docx: any, converter: any, editor: any) => {
    pmDoc: {
        type: string;
        content: any;
        attrs: {
            bodySectPr?: any;
            attributes: any;
        };
    };
    savedTagsToRestore: any;
    pageStyles: {};
    comments: any;
    footnotes: any[];
    endnotes: any[];
    inlineDocumentFonts: any[];
    linkedStyles: any[];
    translatedLinkedStyles: any;
    numbering: {
        abstracts: {};
        definitions: {};
    };
    translatedNumbering: any;
    themeColors: {} | undefined;
    importDiagnostics: any;
} | null;
export declare const defaultNodeListHandler: () => {
    handler: ({ nodes: elements, docx, insideTrackChange, converter, numbering, translatedNumbering, translatedLinkedStyles, editor, filename, parentStyleId, lists, inlineDocumentFonts, path, extraParams, }: {
        nodes: any;
        docx: any;
        insideTrackChange: any;
        converter: any;
        numbering: any;
        translatedNumbering: any;
        translatedLinkedStyles: any;
        editor: any;
        filename: any;
        parentStyleId: any;
        lists: any;
        inlineDocumentFonts: any;
        path?: never[] | undefined;
        extraParams?: {} | undefined;
    }) => any[];
    handlerEntities: any;
};
export declare function translateStyleDefinitions(docx: any): any;
/**
 * Add default styles if missing. Default styles are:
 *
 * Normal, Title, Subtitle, Heading1, Heading2, Heading3
 *
 * Does not mutate the original docx object
 * @param {Object} styles The parsed docx styles [word/styles.xml]
 * @returns {Object | null} The updated styles object with default styles
 */
export declare function addDefaultStylesIfMissing(styles: any): any;
/**
 * Remove any nodes that belong to the inline group when they appear at the root.
 * ProseMirror's doc node only accepts block-level content; inline nodes here cause
 * Invalid content for node doc errors. This is a conservative filter that only
 * drops clearly inline node types if they somehow escape their paragraph.
 *
 * @param {Array<{type: string, content?: any, attrs?: any, marks?: any[]}>} content
 * @returns {Array}
 */
export declare function filterOutRootInlineNodes(content?: never[]): any[];
/**
 * Normalize bookmark nodes that appear as direct table children.
 * Moves bookmarkStart/End into the first/last cell textblock of the table.
 *
 * Some non-conformant DOCX producers place bookmarks as direct table children.
 * Per ECMA-376 §17.13.6.2, they should be inside cells (bookmarkStart) or
 * as children of rows (bookmarkEnd).
 * PM can't accept bookmarks as a direct child of table row and that is why
 * we relocate them for compatibility.
 *
 * @param {Array<{type: string, content?: any[], attrs?: any}>} content
 * @param {Editor} [editor]
 * @returns {Array}
 */
export declare function normalizeTableBookmarksInContent(content: never[] | undefined, editor: any): any[];
/**
 * Inline passthrough nodes render as zero-width spans. If the text before ends
 * with a space and the text after starts with a space we will see a visible
 * double space once the passthrough is hidden. Collapse that edge to a single
 * trailing space on the left and trim the leading whitespace on the right.
 *
 * @param {Array} content
 */
export declare function collapseWhitespaceNextToInlinePassthrough(content?: never[]): void;
//# sourceMappingURL=docxImporter.d.ts.map