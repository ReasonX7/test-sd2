/**
 * Get props by item id
 *
 * Takes in the itemId for the menu item and passes the ContextMenu props to help
 * compute the props needed
 * @param {string} itemId
 * @param {Object} props
 * @returns {Object}
 */
export declare const getPropsByItemId: (itemId: any, props: any) => {
    editor: any;
} | {
    selectedText: any;
    handleClose: any;
    apiKey: any;
    endpoint: any;
    editor: any;
} | {
    onSelect: ({ rows, cols }: {
        rows: any;
        cols: any;
    }) => void;
    editor: any;
} | {
    options: ({
        label: string;
        command: string;
        icon: any;
        props: {
            'data-item': string;
            ariaLabel: string;
        };
        bottomBorder?: undefined;
    } | {
        label: string;
        command: string;
        icon: any;
        bottomBorder: boolean;
        props: {
            'data-item': string;
            ariaLabel: string;
        };
    })[];
    onSelect: ({ command }: {
        command: any;
    }) => void;
    editor: any;
};
/**
 * Get the current editor context for menu logic
 *
 * @param {Object} editor - The editor instance
 * @param {MouseEvent} [event] - Optional mouse event (for context menu)
 * @returns {Promise<Object>} context - Enhanced editor context with comprehensive state information
 */
export declare function getEditorContext(editor: any, event: any): Promise<{
    selectedText: any;
    hasSelection: boolean;
    selectionStart: any;
    selectionEnd: any;
    isInTable: boolean;
    isInList: boolean;
    isInSectionNode: boolean;
    isCellSelection: boolean;
    tableSelectionKind: string | null;
    currentNodeType: any;
    activeMarks: any[];
    isTrackedChange: boolean;
    trackedChangeId: null;
    documentMode: any;
    canUndo: boolean;
    canRedo: boolean;
    isEditable: any;
    clipboardContent: {
        html: null;
        text: null;
        hasContent: boolean;
        raw: null;
    };
    cursorPosition: {
        x: any;
        y: any;
    } | null;
    pos: any;
    node: any;
    event: any;
    trigger: string;
    editor: any;
    trackedChanges: any[];
} | null>;
declare function isCollaborationEnabled(editor: any): boolean;
declare function getCellSelectionInfo(state: any): {
    isCellSelection: boolean;
    tableSelectionKind: null;
} | {
    isCellSelection: boolean;
    tableSelectionKind: string;
};
declare function getStructureFromResolvedPos(state: any, pos: any): {
    isInTable: boolean;
    isInList: boolean;
    isInSectionNode: boolean;
} | null;
export { getStructureFromResolvedPos as __getStructureFromResolvedPosForTest, isCollaborationEnabled as __isCollaborationEnabledForTest, getCellSelectionInfo as __getCellSelectionInfoForTest, };
//# sourceMappingURL=utils.d.ts.map