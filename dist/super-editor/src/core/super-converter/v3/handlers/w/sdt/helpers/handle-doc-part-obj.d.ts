/**
 * @param {Object} params
 * @returns {Array|null}
 */
export declare function handleDocPartObj(params: any): any;
/**
 * Handler for Table of Contents docPartGallery type.
 * Processes ToC content and preserves sdtPr for round-trip.
 * @param {Object} params - The handler parameters
 * @param {Array} params.nodes - Array containing the w:sdtContent node
 * @param {Object} params.nodeListHandler - Handler for processing child nodes
 * @param {Object} params.extraParams - Extra parameters containing sdtPr
 * @param {Object} params.extraParams.sdtPr - The original sdtPr element for passthrough
 * @param {Array} [params.path] - Current processing path for nested nodes
 * @returns {Object} Document part object node configured for Table of Contents
 */
export declare const tableOfContentsHandler: (params: any) => {
    type: string;
    content: any[];
    attrs: {
        id: any;
        docPartGallery: string;
        docPartUnique: any;
        sdtPr: any;
    };
};
/**
 * Generic handler for unknown docPartGallery types.
 * Translates content for display but preserves full sdtPr for round-trip preservation.
 * @param {Object} params - The handler parameters
 * @param {Array} params.nodes - Array containing the w:sdtContent node
 * @param {Object} params.nodeListHandler - Handler for processing child nodes
 * @param {Object} params.extraParams - Extra parameters containing sdtPr and docPartGalleryType
 * @param {Object} params.extraParams.sdtPr - The original sdtPr element for passthrough
 * @param {string} params.extraParams.docPartGalleryType - The type of document part gallery
 * @param {Array} [params.path] - Current processing path for nested nodes
 * @returns {Object} Document part object node with content, type, and attrs including sdtPr passthrough
 */
export declare const genericDocPartHandler: (params: any) => {
    type: string;
    content: any;
    attrs: {
        id: any;
        docPartGallery: any;
        docPartUnique: any;
        sdtPr: any;
    };
};
export declare const normalizeDocPartContent: (nodes?: never[]) => any[];
//# sourceMappingURL=handle-doc-part-obj.d.ts.map