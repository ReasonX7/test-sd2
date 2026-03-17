/**
 * Shared test helpers for OPC package metadata tests.
 *
 * These parse XML strings and extract Override / Relationship entries
 * for assertions. Used by both unit tests and integration tests.
 */
/** Parse Override elements from a [Content_Types].xml string. */
export declare function getOverrides(xmlString: any): any;
/** Parse Relationship elements from a _rels/.rels string. */
export declare function getRelationships(xmlString: any): any;
//# sourceMappingURL=test-helpers.d.ts.map