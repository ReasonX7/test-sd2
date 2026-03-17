/**
 * Update header/footer distances (inches) on the governing section (paragraph-level sectPr).
 * This command targets section-specific margins. If no section break exists at the selection,
 * the command will fail and return false. Use setBodyHeaderFooter for document defaults.
 *
 * Mutates the paragraph's raw sectPr JSON and triggers pagination update.
 *
 * @param {{ headerInches?: number, footerInches?: number }} params - Margin values in inches
 * @param {number} [params.headerInches] - Distance from page top to content area (must be >= 0)
 * @param {number} [params.footerInches] - Distance from page bottom to content area (must be >= 0)
 * @returns {import('./types/index').Command}
 */
export declare const setSectionHeaderFooterAtSelection: ({ headerInches, footerInches }?: {}) => ({ tr, state, editor }: {
    tr: any;
    state: any;
    editor: any;
}) => boolean;
//# sourceMappingURL=setSectionHeaderFooterAtSelection.d.ts.map