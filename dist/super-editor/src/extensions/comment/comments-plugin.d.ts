import { Extension } from '../../core/Extension';
import { PluginKey } from '../../../../../node_modules/.pnpm/prosemirror-state@1.4.4/node_modules/prosemirror-state/dist/index.js';
export declare const CommentsPluginKey: PluginKey<any>;
export declare const CommentsPlugin: Extension<Record<string, never>, Record<string, never>>;
declare const createOrUpdateTrackedChangeComment: ({ event, marks, deletionNodes, nodes, newEditorState, documentId, trackedChangesForId, }: {
    event: any;
    marks: any;
    deletionNodes: any;
    nodes: any;
    newEditorState: any;
    documentId: any;
    trackedChangesForId: any;
}) => any;
declare function findRangeById(doc: any, id: any): {
    from: never;
    to: never;
} | null;
export { createOrUpdateTrackedChangeComment };
export declare const __test__: {
    getActiveCommentId: (doc: any, selection: any) => any;
    findTrackedMark: ({ doc, from, to, offset, }: {
        doc: any;
        from: any;
        to: any;
        offset?: number | undefined;
    }) => undefined;
    handleTrackedChangeTransaction: (trackedChangeMeta: any, trackedChanges: any, newEditorState: any, editor: any) => any;
    getTrackedChangeText: ({ nodes, mark, trackedChangeType, isDeletionInsertion }: {
        nodes: any;
        mark: any;
        trackedChangeType: any;
        isDeletionInsertion: any;
    }) => {
        deletionText: string;
        trackedChangeText: string;
    };
    createOrUpdateTrackedChangeComment: ({ event, marks, deletionNodes, nodes, newEditorState, documentId, trackedChangesForId, }: {
        event: any;
        marks: any;
        deletionNodes: any;
        nodes: any;
        newEditorState: any;
        documentId: any;
        trackedChangesForId: any;
    }) => any;
    findRangeById: typeof findRangeById;
};
//# sourceMappingURL=comments-plugin.d.ts.map