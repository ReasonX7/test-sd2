/**
 * Deduplicate block identities during import so document-api targeting remains stable.
 *
 * Word files can occasionally contain duplicate stable block IDs across blocks.
 * Since stable IDs are used for deterministic targeting in the adapters,
 * duplicates break deterministic targeting and mutations.
 *
 * Only safe block identity attributes are rewritten: sdBlockId, paraId, and blockId.
 *
 * @param {Array<{type?: string, attrs?: Record<string, unknown>, content?: unknown[]}>} content
 * @returns {Array<{type?: string, attrs?: Record<string, unknown>, content?: unknown[]}>}
 */
export declare function normalizeDuplicateBlockIdentitiesInContent(content?: never[]): never[];
//# sourceMappingURL=normalizeDuplicateBlockIdentitiesInContent.d.ts.map