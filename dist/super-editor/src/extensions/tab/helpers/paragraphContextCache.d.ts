/**
 * Get a cached paragraph context or compute and store it.
 * Returns cached context if the paragraph node and revision match, otherwise computes fresh.
 *
 * @param {import('prosemirror-model').Node} paragraph - The paragraph node (immutable)
 * @param {number} startPos - Starting position of the paragraph in the document
 * @param {any} helpers - Editor helpers for context extraction
 * @param {number} revision - Current plugin state revision number (invalidates on doc changes)
 * @param {function(import('prosemirror-model').Node, number, any): any} compute - Function to compute context if cache misses
 * @returns {any} The paragraph context (cached or freshly computed)
 */
export declare function getParagraphContext(paragraph: any, startPos: any, helpers: any, revision: any, compute: any): any;
/**
 * Clears the cached context for a specific paragraph node.
 *
 * @param {import('prosemirror-model').Node} paragraph - The paragraph node to remove from cache
 * @returns {void}
 */
export declare function clearParagraphContext(paragraph: any): void;
/**
 * Clears all cached paragraph contexts by replacing the cache with a fresh WeakMap.
 *
 * @returns {void}
 */
export declare function clearAllParagraphContexts(): void;
//# sourceMappingURL=paragraphContextCache.d.ts.map