/**
 * Bookmark end node handler
 * @param {import('../../v3/node-translator').SCEncoderConfig} params
 * @returns {Object} Handler result
 */
export declare const handleBookmarkEndNode: (params: any) => {
    nodes: any[];
    consumed: number;
};
/**
 * Bookmark end node handler entity
 * @type {Object} Handler entity
 */
export declare const bookmarkEndNodeHandlerEntity: {
    handlerName: string;
    handler: (params: any) => {
        nodes: any[];
        consumed: number;
    };
};
//# sourceMappingURL=bookmarkEndImporter.d.ts.map