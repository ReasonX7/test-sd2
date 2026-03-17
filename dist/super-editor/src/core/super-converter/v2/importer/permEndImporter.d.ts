/**
 * @type {import("./docxImporter.js").NodeHandlerEntry}
 */
export declare const permEndHandlerEntity: {
    handlerName: any;
    handler: (params: any) => {
        nodes: any[];
        consumed: number;
    };
};
/**
 * Convenience wrapper for tests and legacy call sites to invoke the perm end node handler directly.
 * @param {import('./docxImporter').NodeHandlerParams} params
 * @returns {{ nodes: any[], consumed: number }}
 */
export declare const handlePermEndNode: (params: any) => {
    nodes: any[];
    consumed: number;
};
//# sourceMappingURL=permEndImporter.d.ts.map