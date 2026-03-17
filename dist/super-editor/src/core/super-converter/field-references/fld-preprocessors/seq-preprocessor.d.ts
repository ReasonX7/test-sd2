/**
 * Processes a SEQ instruction and creates an `sd:sequenceField` node.
 *
 * SEQ syntax: SEQ identifier [\* formatSwitch] [\s level] [\r N] [\c] [\n] [\h]
 *
 * @param {import('../../v2/types/index').OpenXmlNode[]} nodesToCombine The nodes to combine.
 * @param {string} instrText The instruction text.
 * @param {import('../../v2/docxHelper').ParsedDocx} [_docx] The docx object (unused).
 * @param {Array<{type: string, text?: string}>} [instructionTokens] Raw instruction tokens.
 * @returns {import('../../v2/types/index').OpenXmlNode[]}
 */
export declare function preProcessSeqInstruction(nodesToCombine: any, instrText: any, _docx: any, instructionTokens?: null): {
    name: string;
    type: string;
    attributes: {
        instructionTokens?: undefined;
        instruction: any;
    };
    elements: any;
}[];
//# sourceMappingURL=seq-preprocessor.d.ts.map