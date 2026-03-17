/**
 * Strip all inline styles(but alignment) and non-semantic attributes from HTML
 * Preserves structure while removing presentation
 *
 * @param {string} html - Raw HTML string
 * @param {Document | null | undefined} [domDocument] - Optional DOM document (e.g. from JSDOM) for Node environments
 * @returns {string} Clean HTML with semantic structure only
 */
export declare function stripHtmlStyles(html: any, domDocument: any): any;
//# sourceMappingURL=htmlSanitizer.d.ts.map