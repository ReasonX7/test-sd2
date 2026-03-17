/**
 * Load comments from the ydoc into the comments store.
 *
 * @param {Object} superdoc The SuperDoc instance
 * @returns {boolean} True if comments were loaded into the store
 */
export declare const loadCommentsFromYdoc: (superdoc: any) => boolean;
/**
 * Initialize sync for comments if the module is enabled
 *
 * @param {Object} superdoc The SuperDoc instance
 * @returns {void}
 */
export declare const initCollaborationComments: (superdoc: any) => void;
/**
 * Initialize SuperDoc general Y.Doc for high level collaboration
 * Assigns superdoc.ydoc and superdoc.provider in place
 *
 * @param {Object} superdoc The SuperDoc instance
 * @returns {void}
 */
export declare const initSuperdocYdoc: (superdoc: any) => {
    ydoc: any;
    provider: any;
} | undefined;
/**
 * Process SuperDoc's documents to make them collaborative by
 * adding provider, ydoc, awareness handler, and socket to each document.
 *
 * @param {Object} superdoc The SuperDoc instance
 * @returns {Array[Object]} The processed documents
 */
export declare const makeDocumentsCollaborative: (superdoc: any) => any[];
/**
 * Sync local comments with ydoc and other clients if in collaboration mode and comments module is enabled
 *
 * @param {Object} superdoc
 * @param {Object} event
 * @returns {void}
 */
export declare const syncCommentsToClients: (superdoc: any, event: any) => void;
//# sourceMappingURL=helpers.d.ts.map