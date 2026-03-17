/**
 * Registry of OPC package-level singleton parts and their required metadata.
 *
 * Each entry defines a part that must have exactly one content-type Override in
 * [Content_Types].xml and exactly one root Relationship in _rels/.rels when the
 * part exists in the final package. When the part is absent, both registrations
 * must be removed.
 *
 * Values sourced from ECMA-376 / ISO 29500 and verified against real DOCX
 * fixtures produced by Microsoft Word.
 */
/** @typedef {import('./sync-package-metadata').ManagedPartEntry} ManagedPartEntry */
/** @type {ManagedPartEntry[]} */
export declare const MANAGED_PACKAGE_PARTS: {
    zipPath: string;
    contentType: string;
    relationshipType: string;
}[];
//# sourceMappingURL=managed-parts-registry.d.ts.map