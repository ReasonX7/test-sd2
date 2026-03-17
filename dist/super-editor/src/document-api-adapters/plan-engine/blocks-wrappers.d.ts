import { Editor } from '../../core/Editor';
import { BlocksDeleteInput, BlocksDeleteResult, BlocksListInput, BlocksListResult, BlocksDeleteRangeInput, BlocksDeleteRangeResult, MutationOptions } from '@superdoc/document-api';
export declare function blocksListWrapper(editor: Editor, input?: BlocksListInput): BlocksListResult;
export declare function blocksDeleteWrapper(editor: Editor, input: BlocksDeleteInput, options?: MutationOptions): BlocksDeleteResult;
export declare function blocksDeleteRangeWrapper(editor: Editor, input: BlocksDeleteRangeInput, options?: MutationOptions): BlocksDeleteRangeResult;
//# sourceMappingURL=blocks-wrappers.d.ts.map