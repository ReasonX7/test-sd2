/**
 * EMF/WMF to SVG Converter
 *
 * Converts Windows Enhanced Metafile (EMF) and Windows Metafile (WMF) images
 * to SVG format. The converted SVG is returned as a data URI that can be used
 * as an image source.
 *
 * EMF/WMF rendering code extracted from rtf.js (MIT License)
 * Original: https://github.com/nicktf/rtf.js
 * Copyright (c) 2016 Tom Zoehner, Copyright (c) 2018 Thomas Bluemel
 *
 * @module metafile-converter
 */
/**
 * Configure a DOM environment that can be used when running in Node.
 *
 * @param {{ mockWindow?: Window|null, window?: Window|null, mockDocument?: Document|null, document?: Document|null }|null} env
 */
export declare const setMetafileDomEnvironment: (env: any) => void;
/**
 * Converts an EMF image to SVG data URI.
 *
 * @param {string} data - Base64 encoded data or data URI of the EMF file
 * @param {{ width?: number, height?: number }} [size] - Optional size override
 * @returns {{ dataUri: string, format: string }|null} Data URI plus format, or null if conversion fails
 */
export declare function convertEmfToSvg(data: any, size?: {}): {
    dataUri: string;
    format: string;
} | null;
/**
 * Converts a WMF image to SVG data URI.
 *
 * @param {string} data - Base64 encoded data or data URI of the WMF file
 * @param {{ width?: number, height?: number }} [size] - Optional size override
 * @returns {{ dataUri: string, format: string }|null} Data URI plus format, or null if conversion fails
 */
export declare function convertWmfToSvg(data: any, size?: {}): {
    dataUri: string;
    format: string;
} | null;
/**
 * Converts an EMF or WMF image to SVG data URI based on the file extension.
 *
 * @param {string} dataUri - Base64 data URI of the metafile
 * @param {string} extension - File extension ('emf' or 'wmf')
 * @param {{ width?: number, height?: number }} [size] - Optional size override
 * @returns {{ dataUri: string, format: string }|null} Data URI plus format, or null if conversion fails
 */
export declare function convertMetafileToSvg(dataUri: any, extension: any, size?: {}): {
    dataUri: string;
    format: string;
} | null;
/**
 * Checks if a file extension is a metafile format that can be converted.
 *
 * @param {string} extension - File extension to check
 * @returns {boolean} True if the extension is 'emf' or 'wmf'
 */
export declare function isMetafileExtension(extension: any): boolean;
//# sourceMappingURL=metafile-converter.d.ts.map