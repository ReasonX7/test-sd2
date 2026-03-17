/**
 * Source example.
 * https://github.com/ProseMirror/prosemirror-tables/blob/master/src/tableview.ts
 */
export declare const createTableView: ({ editor }: {
    editor: any;
}) => {
    new (node: any, cellMinWidth: any): {
        editor: any;
        node: any;
        dom: HTMLDivElement;
        table: HTMLTableElement;
        colgroup: HTMLTableColElement;
        contentDOM: HTMLTableSectionElement;
        cellMinWidth: any;
        update(node: any): boolean;
        ignoreMutation(mutation: any): boolean;
    };
};
/**
 * @param {import('./table').TableNode} node
 * @param {HTMLTableColElement} colgroup
 * @param {HTMLTableElement} table
 * @param {number} _cellMinWidth - Reserved for future use (cell minimum width)
 */
export declare function updateColumns(node: any, colgroup: any, table: any, _cellMinWidth: any): void;
//# sourceMappingURL=TableView.d.ts.map