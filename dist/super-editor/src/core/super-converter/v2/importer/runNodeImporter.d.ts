/**
 * @type {import("./docxImporter").NodeHandlerEntry}
 */
export declare const runNodeHandlerEntity: {
    handlerName: any;
    handler: (params: any) => {
        nodes: any[];
        consumed: number;
    };
};
/**
 * Convenience wrapper for tests and legacy call sites to invoke the run node handler directly.
 * @param {import('./docxImporter').NodeHandlerParams} params
 * @returns {{ nodes: any[], consumed: number }}
 */
export declare const handleRunNode: (params: any) => {
    nodes: any[];
    consumed: number;
};
//# sourceMappingURL=runNodeImporter.d.ts.map