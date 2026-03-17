/**
 * Build an inline CSS style string for cell borders.
 *
 * Shared by both `tableCell` and `tableHeader` node `renderDOM` methods
 * so the border-rendering logic stays in one place.
 *
 * @param {import('./createCellBorders').CellBorders | null | undefined} borders
 * @returns {{ style: string } | {}}
 */
export declare const renderCellBorderStyle: (borders: any) => {
    style?: undefined;
} | {
    style: string;
};
//# sourceMappingURL=renderCellBorderStyle.d.ts.map