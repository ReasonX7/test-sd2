import { Plugin } from '../../../../../node_modules/.pnpm/prosemirror-state@1.4.4/node_modules/prosemirror-state/dist/index.js';
/**
 * ProseMirror plugin that recalculates inline `runProperties` for changed runs,
 * keeping run attributes aligned with decoded mark styles and resolved paragraph styles.
 *
 * @param {object} editor Editor instance containing schema, converter data, and paragraph helpers.
 * @returns {Plugin} Plugin that updates run node attributes when changed runs are re-evaluated.
 */
export declare const calculateInlineRunPropertiesPlugin: (editor: any) => Plugin<any>;
/**
 * Extract table context information from a resolved position, if available.
 *
 * @param {import('prosemirror-model').ResolvedPos} $pos
 * @param {number} depth Depth at which to look for table cell context (e.g., run node depth + 1)
 * @returns {{
 *   tableProperties: Record<string, any>|null,
 *   rowIndex: number,
 *   cellIndex: number,
 *   numCells: number,
 *   numRows: number,
 * }|null}
 */
export declare function extractTableInfo($pos: any, depth: any): {
    tableProperties: any;
    rowIndex: any;
    cellIndex: any;
    numCells: any;
    numRows: any;
} | null;
//# sourceMappingURL=calculateInlineRunPropertiesPlugin.d.ts.map