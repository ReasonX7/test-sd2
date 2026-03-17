import { preProcessPageInstruction } from './page-preprocessor';
import { preProcessIndexInstruction } from './index-preprocessor';
/**
 * @callback InstructionPreProcessor
 * @param {import('../../v2/types/index').OpenXmlNode[]} nodesToCombine
 * @param {string} instruction
 * @param {import('../../v2/docxHelper').ParsedDocx} [docx] - The docx object.
 * @returns {import('../../v2/types/index').OpenXmlNode[]}
 */
/**
 * Gets the correct pre-processor function for a given instruction.
 * @param {string} instruction The instruction text.
 * @returns {InstructionPreProcessor | null} The pre-processor function or null if not found.
 */
export declare const getInstructionPreProcessor: (instruction: any) => typeof preProcessPageInstruction | typeof preProcessIndexInstruction | null;
//# sourceMappingURL=index.d.ts.map