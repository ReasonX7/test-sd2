import { default as EventEmitter } from 'eventemitter3';
/**
 * Comments list renderer (not floating comments)
 *
 * This renders a list of comments into an element, connected to main SuperDoc instance
 */
export declare class SuperComments extends EventEmitter {
    element: any;
    config: {
        comments: never[];
        element: null;
        commentsStore: null;
    };
    constructor(options: any, superdoc: any);
    createVueApp(): void;
    close(): void;
    open(): void;
}
//# sourceMappingURL=super-comments-list.d.ts.map