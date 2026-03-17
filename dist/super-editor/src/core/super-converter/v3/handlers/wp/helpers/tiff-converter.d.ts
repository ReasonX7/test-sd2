/**
 * TIFF to PNG Converter
 *
 * Converts TIFF images to PNG format using utif2 for decoding and Canvas for
 * encoding. Browsers cannot natively render TIFF images, so this converts them
 * at import time to a browser-friendly format.
 *
 * @module tiff-converter
 */
/**
 * Configure a DOM environment that can be used when running in Node.
 *
 * @param {{ mockWindow?: Window|null, window?: Window|null, mockDocument?: Document|null, document?: Document|null }|null} env
 */
export declare const setTiffDomEnvironment: (env: any) => void;
/**
 * Checks if a file extension is a TIFF format.
 *
 * @param {string} extension - File extension to check
 * @returns {boolean} True if the extension is 'tiff' or 'tif'
 */
export declare function isTiffExtension(extension: any): boolean;
/**
 * Converts a TIFF image to a PNG data URI.
 *
 * @param {string} data - Base64 encoded data or data URI of the TIFF file
 * @returns {{ dataUri: string, format: string }|null} Data URI plus format, or null if conversion fails
 */
export declare function convertTiffToPng(data: any): {
    dataUri: any;
    format: string;
} | null;
//# sourceMappingURL=tiff-converter.d.ts.map