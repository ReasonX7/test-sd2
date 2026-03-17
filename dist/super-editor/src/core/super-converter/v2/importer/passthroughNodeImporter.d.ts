import { isInlineContext } from '../../utils/inlineContext';
export { isInlineContext };
/**
 * @type {import('docxImporter').NodeHandler}
 */
export declare const handlePassthroughNode: (params: any) => {
    nodes: {
        type: string;
        attrs: {
            originalName: any;
            originalXml: any;
        };
        marks: never[];
        content: any;
    }[];
    consumed: number;
};
/**
 * @type {import('docxImporter').NodeHandlerEntry}
 */
export declare const passthroughNodeHandlerEntity: {
    handlerName: string;
    handler: (params: any) => {
        nodes: {
            type: string;
            attrs: {
                originalName: any;
                originalXml: any;
            };
            marks: never[];
            content: any;
        }[];
        consumed: number;
    };
};
//# sourceMappingURL=passthroughNodeImporter.d.ts.map