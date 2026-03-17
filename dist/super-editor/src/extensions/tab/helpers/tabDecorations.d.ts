export declare const defaultTabDistance = 48;
export declare const defaultLineLength = 816;
export declare const getTabDecorations: (doc: any, view: any, helpers: any, from?: number, to?: null) => any[];
export declare function calculateTabStyle(nodeSize: any, view: any, pos: any, blockParent: any, paragraphContext: any, coordCache?: null, domPosCache?: null): string | null | undefined;
export declare function findParagraphContext($pos: any, cache: any, helpers: any): any;
/**
 * Extract paragraph context for tab layout calculations.
 *
 * @param {import('prosemirror-model').Node} node - The paragraph node
 * @param {number} startPos - Document position where the paragraph starts
 * @param {any} helpers - Helper functions for document operations
 * @param {number} [depth=0] - Nesting depth of the paragraph
 * @returns {Object} Paragraph context with tabStops, indent, and flattened content
 */
export declare function extractParagraphContext(node: any, startPos: any, helpers: any, depth?: number): {
    paragraph: any;
    paragraphDepth: number;
    startPos: any;
    indent: any;
    tabStops: any;
    flattened: any[];
    positionMap: Map<any, any>;
    accumulatedTabWidth: number;
};
export declare function flattenParagraph(paragraph: any, paragraphStartPos: any): {
    entries: any[];
    positionMap: Map<any, any>;
};
export declare function findNextTabIndex(flattened: any, fromIndex: any): any;
export declare function findDecimalBreakPos(flattened: any, startIndex: any, breakChar: any): any;
export declare function measureRangeWidth(view: any, from: any, to: any, coordCache?: null, domPosCache?: null): number;
export declare function getIndentWidth(view: any, paragraphStartPos: any, indentAttrs?: {}, coordCache?: null, domPosCache?: null): number;
export declare function getBlockNodeWidth(view: any, blockStartPos: any): number;
export declare function calculateIndentFallback(indentAttrs?: {}): number;
export declare function getLeftCoord(view: any, pos: any, coordCache?: null, domPosCache?: null): any;
export declare function getCachedDomAtPos(view: any, pos: any, domPosCache?: null): any;
export declare function calcTabHeight(blockParent: any): string;
//# sourceMappingURL=tabDecorations.d.ts.map