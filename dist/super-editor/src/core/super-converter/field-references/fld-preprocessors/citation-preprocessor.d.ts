/**
 * Processes a CITATION instruction and creates an `sd:citation` node.
 *
 * CITATION syntax: CITATION tag [\l locale] [\m tag2] [\m tag3] ...
 *
 * @param {import('../../v2/types/index').OpenXmlNode[]} nodesToCombine The nodes to combine.
 * @param {string} instrText The instruction text.
 * @param {import('../../v2/docxHelper').ParsedDocx} [_docx] The docx object (unused).
 * @param {Array<{type: string, text?: string}>} [instructionTokens] Raw instruction tokens.
 * @returns {import('../../v2/types/index').OpenXmlNode[]}
 */
export declare function preProcessCitationInstruction(nodesToCombine: any, instrText: any, _docx: any, instructionTokens?: null): {
    name: string;
    type: string;
    attributes: {
        instructionTokens?: undefined;
        instruction: any;
    };
    elements: any;
}[];
//# sourceMappingURL=citation-preprocessor.d.ts.map