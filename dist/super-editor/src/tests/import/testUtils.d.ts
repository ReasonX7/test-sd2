/**
 *
 * @returns {NodeListHandler}
 */
export declare const createNodeListHandlerMock: () => {
    handlerEntities: {
        handlerName: string;
        handler: () => {
            nodes: {
                type: string;
                content: {};
                attrs: {};
                marks: never[];
            }[];
            consumed: number;
        };
    }[];
    handler: () => {
        type: string;
        content: {};
        attrs: {};
    }[];
};
//# sourceMappingURL=testUtils.d.ts.map