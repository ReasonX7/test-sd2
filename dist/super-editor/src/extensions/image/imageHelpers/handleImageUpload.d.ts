/**
 * Converts an image file to base64 data URL
 * @category Helper
 * @param {File} file - Image file to convert
 * @returns {Promise<string>} Base64 data URL of the image
 * @example
 * const dataUrl = await handleImageUpload(file);
 * // Returns: "data:image/png;base64,..."
 * @note Adds 250ms delay before reading to ensure file is ready
 */
export declare const handleImageUpload: (file: any) => Promise<unknown>;
//# sourceMappingURL=handleImageUpload.d.ts.map