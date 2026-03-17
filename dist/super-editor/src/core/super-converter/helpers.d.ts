/**
 * Compute CRC32 of a Uint8Array and return as 8-char lowercase hex string.
 * Drop-in replacement for `buffer-crc32(buf).toString('hex')`.
 */
declare function computeCrc32Hex(data: any): string;
/** Decode a base64 string to Uint8Array (works in both Node 16+ and browsers). */
declare function base64ToUint8Array(base64: any): Uint8Array<ArrayBuffer>;
/**
 * Convert a base64 string or data URI to an ArrayBuffer.
 * Accepts ArrayBuffer, TypedArray, data URI, or raw base64 string.
 *
 * @param {string|ArrayBuffer|Uint8Array} data
 * @returns {ArrayBuffer}
 */
declare function dataUriToArrayBuffer(data: any): ArrayBuffer | SharedArrayBuffer;
declare const PIXELS_PER_INCH = 96;
declare function inchesToTwips(inches: any): number | undefined;
declare function twipsToInches(twips: any): number | undefined;
declare function twipsToPixels(twips: any): number | undefined;
declare function pixelsToTwips(pixels: any): number | undefined;
declare function inchesToPixels(inches: any): number | undefined;
declare function pixelsToInches(pixels: any): number | undefined;
declare function twipsToLines(twips: any): number | undefined;
declare function linesToTwips(lines: any): number | undefined;
declare function halfPointToPixels(halfPoints: any): number | undefined;
declare function halfPointToPoints(halfPoints: any): number | undefined;
declare function emuToPixels(emu: any): number | undefined;
declare function pixelsToEmu(px: any): number | undefined;
declare function pixelsToHalfPoints(pixels: any): number | undefined;
declare function eighthPointsToPixels(eighthPoints: any): number | undefined;
declare function pointsToTwips(points: any): number | undefined;
declare function pointsToLines(points: any): number | undefined;
declare function pixelsToEightPoints(pixels: any): number | undefined;
declare function twipsToPt(twips: any): number | undefined;
declare function ptToTwips(pt: any): number | undefined;
declare function rotToDegrees(rot: any): number | undefined;
declare function degreesToRot(degrees: any): number | undefined;
declare function pixelsToPolygonUnits(pixels: any): number | undefined;
declare function polygonUnitsToPixels(pu: any): number | undefined;
/**
 * Converts a DOCX polygon node to an array of pixel coordinates.
 * Automatically removes duplicate closing points that are the same as the starting point,
 * since polygons are assumed to be closed shapes.
 *
 * @param {Object} polygonNode - The polygon node from DOCX XML with wp:start and wp:lineTo elements
 * @returns {Array<[number, number]>|null} Array of [x, y] pixel coordinate pairs, or null if invalid input
 */
declare function polygonToObj(polygonNode: any): any[] | null;
/**
 * Converts an array of pixel coordinates to a DOCX polygon node.
 * Automatically adds a closing wp:lineTo element that connects back to the starting point,
 * ensuring the polygon is properly closed in the DOCX format.
 *
 * @param {Array<[number, number]>} points - Array of [x, y] pixel coordinate pairs
 * @returns {Object|null} DOCX polygon node with wp:start and wp:lineTo elements, or null if invalid input
 */
declare function objToPolygon(points: any): {
    name: string;
    type: string;
    attributes: {
        edited: string;
    };
    elements: never[];
} | null;
/**
 * Get the export value for text indent
 * @param {string|number} indent - The text indent value to export
 * @returns {number} - The export value in twips
 */
declare const getTextIndentExportValue: (indent: any) => any;
declare const getArrayBufferFromUrl: (input: any) => Promise<ArrayBuffer | SharedArrayBuffer>;
declare const getContentTypesFromXml: (contentTypesXml: any) => any;
/**
 * Resolves an OPC relationship target URI to its ZIP entry path.
 *
 * Implements URI resolution per:
 * - ECMA-376 Part 2: Open Packaging Conventions (OPC)
 *   https://www.ecma-international.org/publications-and-standards/standards/ecma-376/
 * - RFC 3986 Section 5: Reference Resolution
 *   https://datatracker.ietf.org/doc/html/rfc3986#section-5
 *
 * Path resolution rules:
 * - Absolute paths (starting with '/') resolve from the package root
 * - Relative paths resolve from the relationship file's parent directory (baseDir)
 * - Supports '..' and '.' path segments per RFC 3986 Section 5.2.4
 *
 * @param {string} target - The relationship target URI from the XML
 * @param {string} [baseDir='word'] - The base directory for relative path resolution
 * @returns {string|null} The resolved ZIP entry path, or null if target is empty/external
 *
 * @example
 * resolveOpcTargetPath('styles.xml', 'word')             // → 'word/styles.xml'
 * resolveOpcTargetPath('./styles.xml', 'word')           // → 'word/styles.xml'
 * resolveOpcTargetPath('/word/styles.xml', 'word')       // → 'word/styles.xml'
 * resolveOpcTargetPath('../customXml/item.xml', 'word')  // → 'customXml/item.xml'
 * resolveOpcTargetPath('media/image.png', 'word')        // → 'word/media/image.png'
 */
declare const resolveOpcTargetPath: (target: any, baseDir?: string) => any;
declare const normalizeHexColor: (hex: any) => any;
declare const getHexColorFromDocxSystem: (docxColor: any) => string | null;
declare const getDocxHighlightKeywordFromHex: (hexColor: any) => any;
declare function isValidHexColor(color: any): boolean;
declare const rgbToHex: (rgb: any) => string;
declare const resolveShadingFillColor: (shading: any) => any;
declare const getLineHeightValueString: (lineHeight: any, defaultUnit: any, lineRule?: string, isObject?: boolean) => string | {
    "line-height"?: undefined;
} | {
    "line-height": string;
};
declare const deobfuscateFont: (arrayBuffer: any, guidHex: any) => any;
declare const hasSomeParentWithClass: (element: any, classname: any) => any;
/**
 * @param {number | string} value Value (e.g. 5000 or "100%")
 * @param {"dxa" | "pct" | "nil" | "auto" | null} type Units: either "dxa" (or null/undefined) for absolute measurements in twips, "pct" for relative measurements (either as 1/50 of a percent, or as a percentage with a trailing "%"), "nil" (zero width, see 17.18.90 of ECMA-376-1:2016), or "auto" (
 *
 * @returns {string | null} CSS specification for size (e.g. `100%`, `25px`) or `null` if the type is `"auto"`
 */
declare function convertSizeToCSS(value: any, type: any): string | null;
/**
 * Detects image type from file content using magic bytes (file signatures).
 * Supports PNG, JPEG, GIF, BMP, TIFF, WEBP.
 *
 * @param {Uint8Array|string} data - Binary data as Uint8Array or base64 string
 * @returns {string|null} - Detected image type (e.g., 'png', 'jpeg') or null if not detected
 */
declare const detectImageType: (data: any) => "png" | "jpeg" | "gif" | "bmp" | "tiff" | "webp" | null;
export { PIXELS_PER_INCH, inchesToTwips, twipsToInches, twipsToPixels, pixelsToTwips, pixelsToInches, pointsToLines, inchesToPixels, twipsToLines, linesToTwips, halfPointToPixels, emuToPixels, pixelsToEmu, pixelsToHalfPoints, halfPointToPoints, eighthPointsToPixels, pixelsToEightPoints, pointsToTwips, rotToDegrees, degreesToRot, objToPolygon, polygonToObj, getArrayBufferFromUrl, getContentTypesFromXml, getHexColorFromDocxSystem, getDocxHighlightKeywordFromHex, normalizeHexColor, isValidHexColor, rgbToHex, ptToTwips, twipsToPt, getLineHeightValueString, deobfuscateFont, hasSomeParentWithClass, getTextIndentExportValue, polygonUnitsToPixels, pixelsToPolygonUnits, convertSizeToCSS, resolveShadingFillColor, resolveOpcTargetPath, computeCrc32Hex, base64ToUint8Array, dataUriToArrayBuffer, detectImageType, };
//# sourceMappingURL=helpers.d.ts.map