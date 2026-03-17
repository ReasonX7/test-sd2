/**
 * Processes a HYPERLINK instruction and creates a `w:hyperlink` node.
 * @param {import('../../v2/types/index').OpenXmlNode[]} nodesToCombine The nodes to combine.
 * @param {string} instruction The instruction text.
 * @param {import('../../v2/docxHelper').ParsedDocx} [docx] - The docx object.
 * @returns {import('../../v2/types/index').OpenXmlNode[]}
 * @see {@link https://ecma-international.org/publications-and-standards/standards/ecma-376/} "Fundamentals And Markup Language Reference", page 1216
 */
export declare function preProcessHyperlinkInstruction(nodesToCombine: any, instruction: any, docx: any): {
    name: string;
    type: string;
    attributes: {
        'r:id': string;
        'w:anchor'?: undefined;
    } | {
        'w:anchor': any;
        'r:id'?: undefined;
    } | {
        'r:id'?: undefined;
        'w:anchor'?: undefined;
    };
    elements: any;
}[];
//# sourceMappingURL=hyperlink-preprocessor.d.ts.map