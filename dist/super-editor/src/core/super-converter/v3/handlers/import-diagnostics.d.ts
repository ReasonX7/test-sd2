/**
 * Import diagnostics collector for inline token validation.
 *
 * Handlers push structured INVALID_INLINE_TOKEN records here during import.
 * The converter pipeline calls `startCollection()` before import and
 * `drainDiagnostics()` after to retrieve and clear collected records.
 *
 * @typedef {import('@superdoc/document-api').InlineTokenDiagnostic} InlineTokenDiagnostic
 */
/**
 * Start collecting diagnostics for a new import.
 * Returns a collection id that can be passed to `pushDiagnostic`/`drainDiagnostics`
 * to isolate concurrent imports.
 *
 * @param {number} [collectionId]
 * @returns {number}
 */
export declare function startCollection(collectionId: any): number;
/**
 * Push a diagnostic record into the collection buffer.
 * @param {InlineTokenDiagnostic} diagnostic
 * @param {number} [collectionId]
 */
export declare function pushDiagnostic(diagnostic: any, collectionId: any): void;
/**
 * Drain and return all collected diagnostics, resetting the buffer.
 * @param {number} [collectionId]
 * @returns {InlineTokenDiagnostic[]}
 */
export declare function drainDiagnostics(collectionId: any): any;
/**
 * Read (but don't drain) the current diagnostics. For testing.
 * @param {number} [collectionId]
 * @returns {ReadonlyArray<InlineTokenDiagnostic>}
 */
export declare function peekDiagnostics(collectionId: any): any;
//# sourceMappingURL=import-diagnostics.d.ts.map