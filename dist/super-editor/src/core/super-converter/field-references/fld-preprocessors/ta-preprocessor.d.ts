/**
 * Processes a TA (Table of Authorities entry) instruction and creates an `sd:authorityEntry` node.
 *
 * TA syntax: TA [\l "long citation"] [\s "short citation"] [\c category] [\b] [\i]
 *
 * @param {import('../../v2/types/index').OpenXmlNode[]} nodesToCombine The nodes to combine.
 * @param {string} instrText The instruction text.
 * @param {import('../../v2/docxHelper').ParsedDocx} [_docx] The docx object (unused).
 * @param {Array<{type: string, text?: string}>} [instructionTokens] Raw instruction tokens.
 * @returns {import('../../v2/types/index').OpenXmlNode[]}
 */
export declare function preProcessTaInstruction(nodesToCombine: any, instrText: any, _docx: any, instructionTokens?: null): {
    name: string;
    type: string;
    attributes: {
        instructionTokens?: undefined;
        instruction: any;
    };
    elements: any;
}[];
//# sourceMappingURL=ta-preprocessor.d.ts.map