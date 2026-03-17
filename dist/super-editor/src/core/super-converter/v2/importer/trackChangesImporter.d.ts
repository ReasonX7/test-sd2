/**
 * @type {import("docxImporter").NodeHandler}
 */
export declare const handleTrackChangeNode: (params: any) => {
    nodes: any;
    consumed: number;
};
/**
 * @type {import("docxImporter").NodeHandlerEntry}
 */
export declare const trackChangeNodeHandlerEntity: {
    handlerName: string;
    handler: (params: any) => {
        nodes: any;
        consumed: number;
    };
};
export declare const __testables__: {
    unwrapTrackChangeNode: (node: any) => any;
};
//# sourceMappingURL=trackChangesImporter.d.ts.map