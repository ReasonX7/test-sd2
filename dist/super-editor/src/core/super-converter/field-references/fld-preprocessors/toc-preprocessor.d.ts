/**
 * Processes a TOC instruction and creates a `sd:tableOfContents` node.
 * @param {import('../../v2/types/index').OpenXmlNode[]} nodesToCombine The nodes to combine.
 * @param {string} instrText The instruction text.
 * @returns {import('../../v2/types/index').OpenXmlNode[]}
 * @see {@link https://ecma-international.org/publications-and-standards/standards/ecma-376/} "Fundamentals And Markup Language Reference", page 1251
 */
export declare function preProcessTocInstruction(nodesToCombine: any, instrText: any): {
    name: string;
    type: string;
    attributes: {
        instruction: any;
    };
    elements: any;
}[];
//# sourceMappingURL=toc-preprocessor.d.ts.map