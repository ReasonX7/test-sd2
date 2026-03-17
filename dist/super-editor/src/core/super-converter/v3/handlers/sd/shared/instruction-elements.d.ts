/**
 * @typedef {Object} InstructionToken
 * @property {string} type - The token type ('text' or 'tab')
 * @property {string} [text] - The text content (for 'text' type tokens)
 */
/**
 * @typedef {InstructionToken | string} InstructionTokenLike
 */
/**
 * Builds OOXML instruction elements from instruction text and tokens.
 *
 * This function handles the conversion of instruction data back to OOXML format,
 * preserving tab tokens that may appear in INDEX field switches.
 *
 * @param {string | null | undefined} instruction - The instruction text string
 * @param {InstructionTokenLike[] | null | undefined} instructionTokens - Raw instruction tokens preserving tabs
 * @returns {Array<Object>} Array of OOXML instruction elements
 *
 * @example
 * // With tokens (preserves tabs)
 * buildInstructionElements('INDEX \\e "\t"', [
 *   { type: 'text', text: 'INDEX \\e "' },
 *   { type: 'tab' },
 *   { type: 'text', text: '"' }
 * ]);
 *
 * @example
 * // Without tokens (simple instruction)
 * buildInstructionElements('TOC \\o "1-3"', null);
 */
export declare const buildInstructionElements: (instruction: any, instructionTokens: any) => ({
    name: string;
    elements: never[];
    attributes?: undefined;
} | {
    name: string;
    attributes: {
        'xml:space': string;
    };
    elements: {
        type: string;
        text: any;
    }[];
})[];
//# sourceMappingURL=instruction-elements.d.ts.map