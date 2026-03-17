/**
 * @typedef {import('pdfjs-dist').PDFDocumentProxy} PDFDocumentProxy
 * @typedef {import('pdfjs-dist').PDFPageProxy} PDFPageProxy
 */
/**
 * @typedef {'pdfjs'} AdapterType
 */
/**
 * @typedef {Object} PDFConfig
 * @property {AdapterType} adapter
 * @property {any} [pdfLib]
 * @property {string} [workerSrc]
 * @property {boolean} [setWorker]
 */
/**
 * @typedef {Object} PDFJSConfig
 * @property {any} pdfLib
 * @property {string} [workerSrc]
 * @property {boolean} [setWorker]
 */
/**
 * @typedef {Object} RenderPagesOptions
 * @property {string} documentId
 * @property {PDFDocumentProxy} pdfDocument
 * @property {HTMLElement} viewerContainer
 * @property {function(string, ...any): void} [emit]
 */
/**
 * @typedef {Object} PageSize
 * @property {number} width
 * @property {number} height
 */
/**
 * @param {Partial<PDFConfig>} [config]
 * @returns {PDFConfig}
 */
export declare const createPDFConfig: (config: any) => any;
/**
 * @abstract
 */
declare class PDFAdapter {
    /**
     * @throws {Error}
     */
    constructor();
}
export declare class PDFJSAdapter extends PDFAdapter {
    /**
     * @param {PDFJSConfig} config
     */
    constructor(config: any);
    /**
     * @param {string | ArrayBuffer | Uint8Array} file
     * @returns {Promise<PDFDocumentProxy>}
     */
    getDocument(file: any): Promise<any>;
    /**
     * @param {PDFDocumentProxy} pdf
     * @param {number} firstPage
     * @param {number} lastPage
     * @returns {Promise<PDFPageProxy[]>}
     */
    getPages(pdf: any, firstPage: any, lastPage: any): Promise<any[]>;
}
export declare class PDFAdapterFactory {
    /**
     * @param {PDFJSConfig & {adapter: AdapterType}} config
     * @returns {PDFAdapter}
     * @throws {Error}
     */
    static create(config: any): any;
}
/**
 * @param {number} version
 * @returns {string}
 */
export declare function getWorkerSrcFromCDN(version: any): string;
export {};
//# sourceMappingURL=pdf-adapter.d.ts.map