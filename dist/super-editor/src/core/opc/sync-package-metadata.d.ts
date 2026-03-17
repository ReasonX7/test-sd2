/**
 * OPC package metadata synchronizer.
 *
 * Reconciles [Content_Types].xml and _rels/.rels with the final set of entries
 * in a DOCX package. This is the single authority for package-level singleton
 * registrations (content-type overrides and root relationships).
 *
 * Designed to run as the last metadata pass before zip serialization, after the
 * legacy `updateContentTypes()` has already handled media, comments, footnotes,
 * headers, and footers.
 *
 * @module opc/sync-package-metadata
 */
/**
 * Synchronize OPC package metadata with the final set of output entries.
 *
 * Reads the current [Content_Types].xml and _rels/.rels, reconciles them
 * against the managed parts registry, and returns corrected XML strings
 * for both files.
 *
 * @param {PackageEntrySource} source - Layered package entry view
 * @returns {SyncResult}
 */
export declare function syncPackageMetadata({ baseFiles, updatedDocs }: {
    baseFiles: any;
    updatedDocs: any;
}): {
    contentTypesXml: string;
    relsXml: string;
};
//# sourceMappingURL=sync-package-metadata.d.ts.map