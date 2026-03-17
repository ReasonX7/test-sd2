/**
 * @typedef {Object} UploadWrapper
 * @property {File|Blob} [originFileObj] Underlying file reference used by some uploaders
 * @property {File|Blob} [file] Underlying file reference used by some uploaders
 * @property {File|Blob} [raw] Underlying file reference used by some uploaders
 * @property {string|number} [uid] Optional unique id from uploaders (ignored)
 * @property {string} [name] Display name (not always reliable for the native file)
 */
/**
 * @typedef {Object} DocumentEntry
 * @property {string} [type] Mime type or shorthand ('docx' | 'pdf' | 'html')
 * @property {string} [name] Filename to display
 * @property {File|Blob|UploadWrapper} [data] File-like data; normalized to File when available, otherwise Blob
 * @property {string} [url] Remote URL to fetch; left as-is for URL flows
 * @property {boolean} [isNewFile]
 */
/**
 * Extract a native File from various wrapper shapes used by UI uploader libraries.
 * Safely handles common wrapper keys or plain Blob/File inputs.
 *
 * @param {File|Blob|UploadWrapper|any} input File-like object or an uploader wrapper
 * @returns {File|Blob|null} Extracted native File/Blob or null if not resolvable
 */
export declare const extractBrowserFile: (input: any) => any;
/**
 * Normalize any supported document input into SuperDoc's expected shape.
 * Accepts File/Blob/uploader wrappers directly, or a config-like object with a `data` field.
 * URL-based entries are returned unchanged for downstream handling.
 *
 * @param {File|Blob|UploadWrapper|DocumentEntry|any} entry
 * @returns {DocumentEntry|any} Normalized document entry or the original value when unchanged
 */
export declare const normalizeDocumentEntry: (entry: any) => any;
//# sourceMappingURL=file.d.ts.map