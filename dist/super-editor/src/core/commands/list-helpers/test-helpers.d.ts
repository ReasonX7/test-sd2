import { EditorState } from '../../../../../../node_modules/.pnpm/prosemirror-state@1.4.4/node_modules/prosemirror-state/dist/index.js';
export declare function createEditor(docNode: any, schema: any): {
    editor: {
        schema: any;
        converter: {
            numbering: {
                definitions: {};
                abstracts: {};
            };
        };
        emit: () => void;
    };
    state: EditorState;
};
export declare function inlineSpanOf(root: any): number[];
export declare function firstInlinePos(root: any): number;
export declare function lastInlinePos(root: any): number;
export declare function selectionInsideFirstAndLastTextblocks(root: any): number[];
export declare function applyCmd(state: any, editor: any, cmd: any): any;
export declare function getSelectionRange(st: any): any[];
export declare function hasNestedListInsideParagraph(root: any): boolean;
export declare const listItemSpec: {
    content: string;
    attrs: {
        level: {
            default: number;
        };
        listLevel: {
            default: number[];
        };
        numId: {
            default: null;
        };
        lvlText: {
            default: null;
        };
        numPrType: {
            default: null;
        };
        listNumberingType: {
            default: null;
        };
    };
    renderDOM(): (string | number)[];
    parseDOM: () => {
        tag: string;
    }[];
};
export declare const orderedListSpec: {
    group: string;
    content: string;
    attrs: {
        listId: {
            default: null;
        };
        'list-style-type': {
            default: string;
        };
        order: {
            default: number;
        };
    };
    renderDOM(): (string | number)[];
    parseDOM: () => {
        tag: string;
    }[];
};
export declare const bulletListSpec: {
    group: string;
    content: string;
    attrs: {
        listId: {
            default: null;
        };
        'list-style-type': {
            default: string;
        };
    };
    renderDOM(): (string | number)[];
    parseDOM: () => {
        tag: string;
    }[];
};
export declare const tableSpec: {
    group: string;
    content: string;
    isolating: boolean;
    toDOM(): (string | (string | number)[])[];
    parseDOM: {
        tag: string;
    }[];
};
export declare const tableRowSpec: {
    content: string;
    toDOM(): (string | number)[];
    parseDOM: {
        tag: string;
    }[];
};
export declare const tableCellSpec: {
    content: string;
    toDOM(): (string | number)[];
    parseDOM: {
        tag: string;
    }[];
};
//# sourceMappingURL=test-helpers.d.ts.map