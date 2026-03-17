import { EditorState } from '../../../../../../node_modules/.pnpm/prosemirror-state@1.4.4/node_modules/prosemirror-state/dist/index.js';
export declare const createState: (doc: any) => EditorState;
export declare const setSelection: (state: any, pos: any, end?: any) => any;
export declare const createDispatch: () => {
    dispatch: (tr: any) => number;
    dispatched: any[];
};
//# sourceMappingURL=commandTestUtils.d.ts.map