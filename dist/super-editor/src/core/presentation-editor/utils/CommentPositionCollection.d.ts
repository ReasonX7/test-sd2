import { Node as ProseMirrorNode } from '../../../../../../node_modules/.pnpm/prosemirror-model@1.25.4/node_modules/prosemirror-model/dist/index.js';
export type CommentPosition = {
    threadId: string;
    start: number;
    end: number;
};
export declare function collectCommentPositions(doc: ProseMirrorNode | null, options: {
    commentMarkName: string;
    trackChangeMarkNames: string[];
}): Record<string, CommentPosition>;
//# sourceMappingURL=CommentPositionCollection.d.ts.map