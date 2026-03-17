/**
 * Creates a file input opener for image selection
 * @category Helper
 * @returns {Function} Function that opens file picker and returns selected file
 * @example
 * const openFile = getFileOpener();
 * const result = await openFile();
 * if (result) console.log(result.file);
 * @note Only accepts JPEG and PNG images
 */
export declare const getFileOpener: () => () => Promise<unknown>;
//# sourceMappingURL=getFileOpener.d.ts.map