/**
 * Update page margins (top/right/bottom/left) for the current section.
 * - If a paragraph-level sectPr exists for the section, mutate that sectPr.
 * - Otherwise fall back to the body-level sectPr (final section).
 *
 * @param {{ topInches?: number; rightInches?: number; bottomInches?: number; leftInches?: number }} params
 * @returns {import('./types/index').Command}
 */
export declare const setSectionPageMarginsAtSelection: ({ topInches, rightInches, bottomInches, leftInches }?: {}) => ({ tr, state, editor }: {
    tr: any;
    state: any;
    editor: any;
}) => boolean;
//# sourceMappingURL=setSectionPageMarginsAtSelection.d.ts.map