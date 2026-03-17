/**
 * Processes a REF instruction and creates an `sd:crossReference` node.
 *
 * REF syntax: REF bookmarkName [\h] [\p] [\r] [\n] [\w] [\d "separator"]
 *
 * @param {import('../../v2/types/index').OpenXmlNode[]} nodesToCombine The nodes to combine.
 * @param {string} instrText The instruction text.
 * @returns {import('../../v2/types/index').OpenXmlNode[]}
 */
export declare function preProcessRefInstruction(nodesToCombine: any, instrText: any): {
    name: string;
    type: string;
    attributes: {
        instruction: any;
        fieldType: string;
    };
    elements: any;
}[];
//# sourceMappingURL=ref-preprocessor.d.ts.map