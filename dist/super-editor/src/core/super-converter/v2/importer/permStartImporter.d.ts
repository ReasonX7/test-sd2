/**
 * @type {import("./docxImporter").NodeHandlerEntry}
 */
export declare const permStartHandlerEntity: {
    handlerName: any;
    handler: (params: any) => {
        nodes: any[];
        consumed: number;
    };
};
/**
 * Convenience wrapper for tests and legacy call sites to invoke the perm start node handler directly.
 * @param {import('./docxImporter').NodeHandlerParams} params
 * @returns {{ nodes: any[], consumed: number }}
 */
export declare const handlePermStartNode: (params: any) => {
    nodes: any[];
    consumed: number;
};
//# sourceMappingURL=permStartImporter.d.ts.map