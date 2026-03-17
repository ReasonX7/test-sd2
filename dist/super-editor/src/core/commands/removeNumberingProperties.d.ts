export declare const removeNumberingProperties: ({ checkType }?: {
    checkType?: string | undefined;
}) => (props: any) => boolean;
/**
 * Check if a paragraph node is visually empty.
 * A paragraph is considered visually empty if it has no text content
 * (ignoring empty <run> wrappers) and no hardBreak.
 * @param {import('prosemirror-model').Node} node
 * @returns {boolean}
 */
declare function isVisuallyEmptyParagraph(node: any): boolean;
export { isVisuallyEmptyParagraph };
//# sourceMappingURL=removeNumberingProperties.d.ts.map