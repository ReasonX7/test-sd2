/**
 * @typedef {Object} NormalizedTableAttrs
 * @property {string | null} tableStyleId - Resolved style ID (null if source is 'none')
 * @property {Object} [borders] - Fallback borders when no style exists
 * @property {Object} [tableProperties] - Table properties including fallback cellMargins
 */
/**
 * Resolves the preferred table style ID from the editor's converter context.
 * Encapsulates settings access and style catalog lookup.
 *
 * @param {Object} editor - The super-editor instance
 * @returns {{ styleId: string | null, source: string }}
 */
export declare function resolvePreferredNewTableStyleIdFromEditor(editor: any): import('@superdoc/style-engine/ooxml').ResolvedStyle;
/**
 * Computes the attributes for a newly created table.
 *
 * When a style is resolved, returns only `tableStyleId` — borders come from
 * the style at render time via `resolveTableProperties`.
 * When no style exists (`source: 'none'`), returns inline fallback borders
 * and cell padding so the table renders with sensible defaults.
 *
 * @param {Object} editor - The super-editor instance
 * @returns {NormalizedTableAttrs}
 */
export declare function normalizeNewTableAttrs(editor: any): {
    tableStyleId: null;
    borders: {
        top: {
            readonly val: "single";
            readonly size: 4;
            readonly color: "#000000";
        };
        left: {
            readonly val: "single";
            readonly size: 4;
            readonly color: "#000000";
        };
        bottom: {
            readonly val: "single";
            readonly size: 4;
            readonly color: "#000000";
        };
        right: {
            readonly val: "single";
            readonly size: 4;
            readonly color: "#000000";
        };
        insideH: {
            readonly val: "single";
            readonly size: 4;
            readonly color: "#000000";
        };
        insideV: {
            readonly val: "single";
            readonly size: 4;
            readonly color: "#000000";
        };
    };
    tableProperties: {
        borders: {
            top: {
                readonly val: "single";
                readonly size: 4;
                readonly color: "#000000";
            };
            left: {
                readonly val: "single";
                readonly size: 4;
                readonly color: "#000000";
            };
            bottom: {
                readonly val: "single";
                readonly size: 4;
                readonly color: "#000000";
            };
            right: {
                readonly val: "single";
                readonly size: 4;
                readonly color: "#000000";
            };
            insideH: {
                readonly val: "single";
                readonly size: 4;
                readonly color: "#000000";
            };
            insideV: {
                readonly val: "single";
                readonly size: 4;
                readonly color: "#000000";
            };
        };
        cellMargins: {
            marginTop: {
                value: 0;
                type: string;
            };
            marginBottom: {
                value: 0;
                type: string;
            };
            marginLeft: {
                value: 108;
                type: string;
            };
            marginRight: {
                value: 108;
                type: string;
            };
        };
        tableStyleId?: undefined;
        tblLook?: undefined;
    };
} | {
    tableStyleId: string | null;
    tableProperties: {
        tableStyleId: string | null;
        tblLook: {
            firstColumn?: boolean;
            firstRow?: boolean;
            lastColumn?: boolean;
            lastRow?: boolean;
            noHBand?: boolean;
            noVBand?: boolean;
            val?: string;
        };
        borders?: undefined;
        cellMargins?: undefined;
    };
    borders?: undefined;
};
/**
 * Fallback style ID for standalone contexts (markdown import without editor).
 * Matches Word behavior where `TableGrid` is always the default.
 */
export declare const STANDALONE_TABLE_STYLE_ID = "TableGrid";
//# sourceMappingURL=normalizeNewTableAttrs.d.ts.map