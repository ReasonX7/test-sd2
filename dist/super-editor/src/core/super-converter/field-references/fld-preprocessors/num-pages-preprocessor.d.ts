/**
 * Processes a NUMPAGES instruction and creates a `sd:totalPageNumber` node.
 *
 * @param {import('../../v2/types/index').OpenXmlNode[]} nodesToCombine The nodes between separate and end.
 * @param {string} [_instrText] The instruction text (unused for NUMPAGES).
 * @param {import('../../v2/types/index').OpenXmlNode | null} [fieldRunRPr=null] The w:rPr node captured from field sequence nodes (begin, instrText, or separate). This is where Word stores styling for page number fields when no content exists between separate and end markers. Must be a node with name === 'w:rPr' to be used; other node types are ignored for safety.
 * @returns {import('../../v2/types/index').OpenXmlNode[]}
 * @see {@link https://ecma-international.org/publications-and-standards/standards/ecma-376/} "Fundamentals And Markup Language Reference", page 1233
 */
export declare function preProcessNumPagesInstruction(nodesToCombine: any, _instrText: any, fieldRunRPr?: null): {
    name: string;
    type: string;
}[];
//# sourceMappingURL=num-pages-preprocessor.d.ts.map