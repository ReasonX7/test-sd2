/**
 * Insert (or ensure) a paragraph-level sectPr at the selection.
 * If a sectPr already exists on the governing paragraph, it will be reused and updated.
 * Optionally applies header/footer distances (inches) to the new/updated sectPr.
 *
 * This creates a section break, which allows different pages to have different margins.
 * The new margins apply starting from the next page after the section break.
 *
 * @param {{ headerInches?: number, footerInches?: number }} params - Optional margin values in inches
 * @param {number} [params.headerInches] - Distance from page top to content area (must be >= 0)
 * @param {number} [params.footerInches] - Distance from page bottom to content area (must be >= 0)
 * @returns {import('./types/index').Command}
 */
export declare const insertSectionBreakAtSelection: ({ headerInches, footerInches }?: {}) => ({ tr, state, editor }: {
    tr: any;
    state: any;
    editor: any;
}) => boolean;
//# sourceMappingURL=insertSectionBreakAtSelection.d.ts.map