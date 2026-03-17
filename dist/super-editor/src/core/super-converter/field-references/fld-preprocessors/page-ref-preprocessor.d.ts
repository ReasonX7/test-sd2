/**
 * Processes a PAGEREF instruction and creates a `sd:pageReference` node.
 * @param {import('../../v2/types/index').OpenXmlNode[]} nodesToCombine The nodes to combine.
 * @param {string} instrText The instruction text.
 * @returns {import('../../v2/types/index').OpenXmlNode[]}
 * @see {@link https://ecma-international.org/publications-and-standards/standards/ecma-376/} "Fundamentals And Markup Language Reference", page 1234
 */
export declare function preProcessPageRefInstruction(nodesToCombine: any, instrText: any): {
    name: string;
    type: string;
    attributes: {
        instruction: any;
    };
    elements: any;
}[];
//# sourceMappingURL=page-ref-preprocessor.d.ts.map