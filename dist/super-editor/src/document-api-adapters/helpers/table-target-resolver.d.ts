import { Node as ProseMirrorNode } from '../../../../../node_modules/.pnpm/prosemirror-model@1.25.4/node_modules/prosemirror-model/dist/index.js';
import { Editor } from '../../core/Editor';
import { BlockNodeAddress, TableLocator, TableCreateLocation } from '@superdoc/document-api';
import { BlockCandidate } from './node-address-resolver';
/**
 * Resolved table information from a {@link TableLocator}.
 */
export interface ResolvedTable {
    candidate: BlockCandidate;
    address: BlockNodeAddress;
}
/**
 * Resolves a {@link TableLocator} to a table {@link BlockCandidate}.
 *
 * Accepts either `target` (a full {@link BlockNodeAddress}) or a bare
 * `nodeId` string. Validates that the resolved candidate is a table node.
 *
 * @throws {DocumentApiAdapterError} `INVALID_TARGET` if both or neither locator fields are provided.
 * @throws {DocumentApiAdapterError} `TARGET_NOT_FOUND` if the node cannot be found.
 * @throws {DocumentApiAdapterError} `INVALID_TARGET` if the resolved node is not a table.
 */
export declare function resolveTableLocator(editor: Editor, locator: TableLocator, operationName: string): ResolvedTable;
/**
 * Resolves a {@link TableCreateLocation} to an absolute document position.
 *
 * Handles `documentStart`, `documentEnd`, `before`, and `after` variants.
 *
 * @throws {DocumentApiAdapterError} `TARGET_NOT_FOUND` if the reference block cannot be found.
 */
export declare function resolveTableCreateLocation(editor: Editor, location: TableCreateLocation, operationName: string): number;
/**
 * Resolved row within a table: the table context, the row node, its absolute
 * position, and its index within the table.
 */
export interface ResolvedRow {
    table: ResolvedTable;
    rowNode: ProseMirrorNode;
    rowPos: number;
    rowIndex: number;
}
/**
 * Resolves a row within a table using the mixed locator pattern shared by
 * most row operations.
 *
 * Accepts either:
 * - Direct row address via `target`/`nodeId` pointing at a tableRow
 * - Table-scoped: `tableTarget`/`tableNodeId` + `rowIndex`
 *
 * @throws {DocumentApiAdapterError} Various target/validation errors.
 */
export declare function resolveRowLocator(editor: Editor, input: {
    target?: BlockNodeAddress;
    nodeId?: string;
    tableTarget?: BlockNodeAddress;
    tableNodeId?: string;
    rowIndex?: number;
}, operationName: string): ResolvedRow;
/**
 * Resolved cell within a table: the table context, the cell node, its absolute
 * position, and its row/column indices.
 */
export interface ResolvedCell {
    table: ResolvedTable;
    cellNode: ProseMirrorNode;
    cellPos: number;
    rowIndex: number;
    columnIndex: number;
}
/**
 * Resolves a {@link CellLocator} to a cell within its parent table.
 *
 * Uses the same `target`/`nodeId` pattern as table locators but expects
 * the resolved node to be a `tableCell` (or `tableHeader`).
 *
 * @throws {DocumentApiAdapterError} Various target/validation errors.
 */
export declare function resolveCellLocator(editor: Editor, locator: {
    target?: BlockNodeAddress;
    nodeId?: string;
}, operationName: string): ResolvedCell;
/**
 * Resolves a merge-range locator to a table plus validated start/end coordinates.
 *
 * @throws {DocumentApiAdapterError} Various target/validation errors.
 */
export declare function resolveMergeRangeLocator(editor: Editor, input: {
    tableTarget?: BlockNodeAddress;
    tableNodeId?: string;
    start: {
        rowIndex: number;
        columnIndex: number;
    };
    end: {
        rowIndex: number;
        columnIndex: number;
    };
}, operationName: string): {
    table: ResolvedTable;
    startRow: number;
    startCol: number;
    endRow: number;
    endCol: number;
};
/**
 * Resolved column within a table: the table context plus validated column index.
 */
export interface ResolvedColumn {
    table: ResolvedTable;
    columnIndex: number;
    columnCount: number;
}
/**
 * Resolves a table-scoped column locator.
 *
 * @throws {DocumentApiAdapterError} Various target/validation errors.
 */
export declare function resolveColumnLocator(editor: Editor, input: {
    tableTarget?: BlockNodeAddress;
    tableNodeId?: string;
    columnIndex: number;
}, operationName: string): ResolvedColumn;
/**
 * Gets the column count from the first row's cells (summing their colspans).
 */
export declare function getTableColumnCount(tableNode: ProseMirrorNode): number;
/**
 * Returns a table-mutation failure result matching {@link TableMutationFailure}.
 */
export declare function toTableFailure(code: 'NO_OP' | 'INVALID_TARGET' | 'TARGET_NOT_FOUND' | 'CAPABILITY_UNAVAILABLE', message: string, details?: unknown): {
    success: false;
    failure: {
        code: typeof code;
        message: string;
        details?: unknown;
    };
};
//# sourceMappingURL=table-target-resolver.d.ts.map