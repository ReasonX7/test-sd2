/**
 * Translate a structured content block node to its XML representation.
 * @param {Object} params - The parameters for translation.
 * @returns {Object} The XML representation of the structured content block.
 */
export declare function translateDocumentSection(params: any): {
    name: string;
    elements: {
        name: string;
        elements: any[];
    }[];
};
/**
 * Generate the sdtPr tag for a document section.
 * @param {string} id - The unique identifier for the section.
 * @param {string} title - The title of the section.
 * @param {string} tag - The tag containing section metadata.
 * @param {Object} sdtPr - The original sdtPr element for passthrough.
 * @returns {Object} The sdtPr tag object.
 */
export declare const generateSdtPrTagForDocumentSection: (id: any, title: any, tag: any, sdtPr: any) => {
    name: string;
    elements: {
        name: string;
        attributes: {
            'w:val': any;
        };
    }[];
};
//# sourceMappingURL=translate-document-section.d.ts.map