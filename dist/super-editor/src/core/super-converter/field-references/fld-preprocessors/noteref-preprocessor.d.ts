/**
 * Processes a NOTEREF instruction and creates an `sd:crossReference` node.
 *
 * NOTEREF syntax: NOTEREF bookmarkName [\h] [\f] [\p]
 *
 * @param {import('../../v2/types/index').OpenXmlNode[]} nodesToCombine The nodes to combine.
 * @param {string} instrText The instruction text.
 * @returns {import('../../v2/types/index').OpenXmlNode[]}
 */
export declare function preProcessNoterefInstruction(nodesToCombine: any, instrText: any): {
    name: string;
    type: string;
    attributes: {
        instruction: any;
        fieldType: string;
    };
    elements: any;
}[];
//# sourceMappingURL=noteref-preprocessor.d.ts.map