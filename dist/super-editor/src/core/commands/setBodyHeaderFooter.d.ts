/**
 * Update document default header/footer distances (inches) via editor.updatePageStyle.
 * Triggers pagination update.
 *
 * @param {{ headerInches?: number, footerInches?: number }} params - Margin values in inches
 * @param {number} [params.headerInches] - Distance from page top to content area (must be >= 0)
 * @param {number} [params.footerInches] - Distance from page bottom to content area (must be >= 0)
 * @returns {import('./types/index').Command}
 */
export declare const setBodyHeaderFooter: ({ headerInches, footerInches }?: {}) => ({ editor }: {
    editor: any;
}) => boolean;
//# sourceMappingURL=setBodyHeaderFooter.d.ts.map