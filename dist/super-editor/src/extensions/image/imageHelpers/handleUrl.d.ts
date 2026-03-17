/**
 * Handles URL to File conversion with comprehensive CORS error handling
 */
/**
 * Converts a URL to a File object with proper CORS error handling
 * @param {string} url - The image URL to fetch
 * @param {string} [filename] - Optional filename for the resulting file
 * @param {string} [mimeType] - Optional MIME type for the resulting file
 * @returns {Promise<File|null>} File object or null if CORS prevents access
 */
export declare const urlToFile: (url: any, filename: any, mimeType: any) => Promise<File | null>;
/**
 * Validates if a URL can be accessed without CORS issues
 * @param {string} url - The URL to validate
 * @returns {Promise<boolean>} True if the URL is accessible without CORS issues
 */
export declare const validateUrlAccessibility: (url: any) => Promise<boolean>;
//# sourceMappingURL=handleUrl.d.ts.map