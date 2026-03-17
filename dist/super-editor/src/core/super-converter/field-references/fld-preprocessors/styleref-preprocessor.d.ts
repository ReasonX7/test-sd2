/**
 * Processes a STYLEREF instruction and creates an `sd:crossReference` node.
 *
 * STYLEREF syntax: STYLEREF "styleName" [\l] [\n] [\p] [\r] [\t] [\w]
 *
 * @param {import('../../v2/types/index').OpenXmlNode[]} nodesToCombine The nodes to combine.
 * @param {string} instrText The instruction text.
 * @returns {import('../../v2/types/index').OpenXmlNode[]}
 */
export declare function preProcessStylerefInstruction(nodesToCombine: any, instrText: any): {
    name: string;
    type: string;
    attributes: {
        instruction: any;
        fieldType: string;
    };
    elements: any;
}[];
//# sourceMappingURL=styleref-preprocessor.d.ts.map