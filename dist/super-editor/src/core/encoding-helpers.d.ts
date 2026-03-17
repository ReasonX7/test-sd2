/**
 * Quick check for .xml / .rels
 * @param {string} name
 * @returns {boolean} True if the name has a .xml or .rels extension
 */
export declare const isXmlLike: (name: any) => boolean;
/**
 * Hex dump for optional debugging
 * @param {Uint8Array|ArrayBuffer} bytes
 * @param {number} n
 * @returns {string} Hex dump
 */
export declare function hex(bytes: any, n?: number): string;
/**
 * Try to detect encoding by BOM / null density
 * @param {Uint8Array} u8
 * @returns {string} Detected encoding
 */
export declare function sniffEncoding(u8: any): "utf-8" | "utf-16le" | "utf-16be";
/**
 * Remove leading BOM from already-decoded JS string
 * @param {string} str
 * @returns {string} Cleaned string without BOM
 */
export declare function stripBOM(str: any): any;
/**
 * Decode XML/RELS content to a clean JS string.
 * Accepts: string | Uint8Array | ArrayBuffer
 * @param {string|Uint8Array|ArrayBuffer} content
 * @returns {string} Clean XML string
 */
export declare function ensureXmlString(content: any): any;
//# sourceMappingURL=encoding-helpers.d.ts.map