/**
 * Special cases of w:p based on paragraph properties
 *
 * If we detect a list node, we need to get all nodes that are also lists and process them together
 * in order to combine list item nodes into list nodes.
 *
 * @param {import('../../v3/node-translator').SCEncoderConfig} params
 * @returns {Object} Handler result
 */
export declare const handleParagraphNode: (params: any) => {
    nodes: any[];
    consumed: number;
};
/**
 * Paragraph node handler entity
 * @type {Object} Handler entity
 */
export declare const paragraphNodeHandlerEntity: {
    handlerName: string;
    handler: (params: any) => {
        nodes: any[];
        consumed: number;
    };
};
//# sourceMappingURL=paragraphNodeImporter.d.ts.map