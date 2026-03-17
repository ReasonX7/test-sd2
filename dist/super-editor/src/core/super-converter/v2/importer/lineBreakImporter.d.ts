/**
 * Line break node handler
 * @param {import('../../v3/node-translator').SCEncoderConfig} params
 * @returns {Object} Handler result
 */
export declare const handler: (params: any) => {
    nodes: any[];
    consumed: number;
};
/**
 * Line break node handler entity
 * @type {Object} Handler entity
 */
export declare const lineBreakNodeHandlerEntity: {
    handlerName: string;
    handler: (params: any) => {
        nodes: any[];
        consumed: number;
    };
};
//# sourceMappingURL=lineBreakImporter.d.ts.map