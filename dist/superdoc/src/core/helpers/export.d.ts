/**
 * Create a download link for a blob
 *
 * @param {Blob|ArrayBuffer|ArrayBufferView|string} data The data to download
 * @param {string} name The name of the file
 * @param {string} extension The extension of the file
 * @returns {Blob} The blob that was used for the download.
 */
export declare const createDownload: (data: any, name: any, extension: any) => Blob;
/**
 * Generate a filename safe string
 *
 * @param {string} currentName The current name of the file
 * @returns {string} The cleaned name
 */
export declare const cleanName: (currentName: any) => any;
//# sourceMappingURL=export.d.ts.map