/**
 * Returns a cached copy of the given schema with a catch-all node appended.
 * The catch-all node matches any element not already handled by the real schema,
 * allowing detection of unsupported content.
 *
 * @param {Schema} baseSchema
 * @returns {Schema}
 */
export declare function getCatchAllSchema(baseSchema: any): any;
/**
 * Parses an element with a catch-all schema to detect unsupported content.
 * Returns an aggregated list of unsupported items grouped by tagName.
 *
 * @param {Element} element - The DOM element to parse
 * @param {Schema} schema - The real editor schema
 * @returns {UnsupportedContentItem[]}
 */
export declare function detectUnsupportedContent(element: any, schema: any): any[];
//# sourceMappingURL=catchAllSchema.d.ts.map