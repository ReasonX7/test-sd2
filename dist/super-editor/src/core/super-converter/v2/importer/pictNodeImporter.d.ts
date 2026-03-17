/**
 * v2 handler that matches `w:pict` elements and delegates to the pict
 * node-type strategy for import.
 *
 * NOTE: We intentionally avoid importing pict-translator here to prevent a
 * circular initialisation chain:
 *   pictNodeImporter → pict-translator → translate-content-block → exporter
 *     → SuperConverter → docxImporter → pictNodeImporter
 *
 * @type {import("./types/index.js").NodeHandler}
 */
export declare const handlePictNode: (params: any) => any;
/**
 * @type {import("./types/index.js").NodeHandlerEntry}
 */
export declare const pictNodeHandlerEntity: {
    handlerName: string;
    handler: (params: any) => any;
};
//# sourceMappingURL=pictNodeImporter.d.ts.map