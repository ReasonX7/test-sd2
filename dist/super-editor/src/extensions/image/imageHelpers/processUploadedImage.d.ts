/**
 * Process an uploaded image to ensure it fits within the editor's content area
 * @category Helper
 * @param {string|File} fileData - Base64 string or File object
 * @param {Function} getMaxContentSize - Function returning max width/height constraints
 * @returns {Promise<string|Object>} Processed image data
 * @example
 * const processed = await processUploadedImage(file, () => editor.getMaxContentSize());
 * // Returns resized image maintaining aspect ratio
 * @note Uses multi-step Hermite resize for high quality
 * @note Respects device pixel ratio for crisp display
 */
export declare const processUploadedImage: (fileData: any, getMaxContentSize: any) => Promise<unknown>;
/**
 * Calculate allowed image dimensions based on editor constraints
 * @category Helper
 * @param {number} width - Original image width
 * @param {number} height - Original image height
 * @param {Function} getMaxContentSize - Function returning max width/height constraints
 * @returns {Object} Object with adjusted width and height
 * @example
 * const { width, height } = getAllowedImageDimensions(1920, 1080, () => editor.getMaxContentSize());
 * @note Maintains aspect ratio while fitting within max dimensions
 */
export declare const getAllowedImageDimensions: (width: any, height: any, getMaxContentSize: any) => {
    width: any;
    height: any;
};
//# sourceMappingURL=processUploadedImage.d.ts.map