import { SDFragment, NestingPolicy, Placement, TextAddress } from '@superdoc/document-api';
import { Editor } from '../../core/Editor';
/** Options for structural insert. */
export interface StructuralInsertOptions {
    target?: TextAddress;
    content: SDFragment;
    placement?: Placement;
    nestingPolicy?: NestingPolicy;
    /** Tracked or direct mode. When 'tracked', the transaction carries tracked-change metadata. */
    changeMode?: 'direct' | 'tracked';
    /** When true, runs all validation (target resolution, materialization, nesting policy) but skips the transaction dispatch. */
    dryRun?: boolean;
}
/** Options for structural replace. */
export interface StructuralReplaceOptions {
    target: TextAddress;
    content: SDFragment;
    nestingPolicy?: NestingPolicy;
    /** Tracked or direct mode. When 'tracked', the transaction carries tracked-change metadata. */
    changeMode?: 'direct' | 'tracked';
    /** When true, runs all validation (target resolution, materialization, nesting policy) but skips the transaction dispatch. */
    dryRun?: boolean;
}
/** Result of a structural write operation. */
export interface StructuralWriteResult {
    success: boolean;
    insertedBlockIds: string[];
}
/**
 * Executes a structural insert: materializes an SDFragment and inserts
 * it at the resolved position in the ProseMirror document.
 */
export declare function executeStructuralInsert(editor: Editor, options: StructuralInsertOptions): StructuralWriteResult;
/**
 * Executes a structural replace: materializes an SDFragment and replaces
 * the target block in the ProseMirror document.
 *
 * Target resolution uses block-level addressing: the entire block node
 * (from pos to pos + nodeSize) is replaced, not just its text content.
 */
export declare function executeStructuralReplace(editor: Editor, options: StructuralReplaceOptions): StructuralWriteResult;
export { materializeFragment } from './node-materializer';
export { resolveInsertTarget, resolveReplaceTarget } from './target-resolver';
export { resolvePlacement } from './placement-resolver';
export { enforceNestingPolicy } from './nesting-guard';
//# sourceMappingURL=index.d.ts.map