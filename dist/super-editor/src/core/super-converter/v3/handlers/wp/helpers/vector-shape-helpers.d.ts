/**
 * Converts a preset color name (a:prstClr) to its hex value.
 * Per ECMA-376 Part 1, Section 20.1.10.47 (ST_PresetColorVal).
 * @param {string} name - The preset color name (e.g., 'black', 'white', 'red')
 * @returns {string|null} Hex color value, or null if not recognized
 */
export declare function getPresetColor(name: any): any;
/**
 * Converts a theme color name to its corresponding hex color value.
 * Uses the default Office theme color palette.
 * @param {string} name - The theme color name
 * @returns {string} Hex color value
 */
export declare function getThemeColor(name: any): any;
/**
 * Applies a color modifier to a hex color.
 * Used to transform Office theme colors according to DrawingML specifications.
 * @param {string} hexColor - The hex color to modify
 * @param {'shade'|'tint'|'lumMod'|'lumOff'} modifier - The type of color modification to apply
 * @param {string|number} value - The modifier value in Office format
 * @returns {string} The modified hex color
 */
export declare function applyColorModifier(hexColor: any, modifier: any, value: any): any;
/**
 * Extracts the stroke width from a shape's properties (spPr).
 * In OOXML, a:ln w="0" means "hairline" (thinnest visible line), not invisible.
 * Word renders hairline strokes at approximately 0.75px.
 * @param {Object} spPr - The shape properties element
 * @returns {number} The stroke width in pixels, or 1 if not found
 */
export declare function extractStrokeWidth(spPr: any): number;
/**
 * Extracts line end marker configuration (arrowheads) from a shape's properties.
 * @param {Object} spPr - The shape properties element
 * @returns {{ head?: { type?: string, width?: string, length?: string }, tail?: { type?: string, width?: string, length?: string } }|null}
 *   Line end configuration, or null when not present.
 */
export declare function extractLineEnds(spPr: any): {
    head: {
        type: any;
        width: any;
        length: any;
    } | undefined;
    tail: {
        type: any;
        width: any;
        length: any;
    } | undefined;
} | null;
/**
 * Extracts the stroke color from a shape's properties.
 * Checks direct stroke definition in spPr first, then falls back to style reference.
 * @param {Object} spPr - The shape properties element
 * @param {Object} style - The shape style element (wps:style)
 * @returns {string|null} Hex color value
 */
export declare function extractStrokeColor(spPr: any, style: any): any;
/**
 * Extracts the fill color from a shape's properties.
 * Checks direct fill definition in spPr first, then falls back to style reference.
 * @param {Object} spPr - The shape properties element
 * @param {Object} style - The shape style element (wps:style)
 * @returns {string|null} Hex color value
 */
export declare function extractFillColor(spPr: any, style: any): any;
/**
 * Extracts custom geometry path data from a:custGeom element and converts it to SVG paths.
 * Per ECMA-376, a:custGeom contains a:pathLst with path commands (moveTo, lnTo, cubicBezTo,
 * quadBezTo, close) in a coordinate space defined by the path's w/h attributes.
 * Note: arcTo is not currently translated (no SVG arc equivalent is emitted; it is skipped).
 * @param {Object} spPr - The shape properties element (a:spPr or wps:spPr)
 * @returns {{ paths: Array<{ d: string, w: number, h: number }> } | null}
 */
export declare function extractCustomGeometry(spPr: any): {
    paths: any;
} | null;
//# sourceMappingURL=vector-shape-helpers.d.ts.map