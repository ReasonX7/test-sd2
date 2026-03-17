import { TextAddress } from '@superdoc/document-api';
import { Node as ProseMirrorNode } from '../../../../../node_modules/.pnpm/prosemirror-model@1.25.4/node_modules/prosemirror-model/dist/index.js';
import { Editor } from '../../core/Editor';
/** Resolved insertion target with absolute ProseMirror position. */
export interface ResolvedInsertTarget {
    /** Absolute ProseMirror position for insertion. */
    insertPos: number;
    /** Whether the target is at the structural end of the document (no text blocks). */
    structuralEnd: boolean;
    /** The effective TextAddress used for resolution (may differ from input). */
    effectiveTarget?: TextAddress;
    /** The ProseMirror node at the target position (for placement resolution). */
    targetNode?: ProseMirrorNode;
    /** The starting position of the target node (for placement resolution). */
    targetNodePos?: number;
}
/** Resolved replacement target covering a full block node range. */
export interface ResolvedReplaceTarget {
    /** Absolute start position of the block node. */
    from: number;
    /** Absolute end position of the block node (pos + nodeSize). */
    to: number;
    /** The effective TextAddress used for resolution. */
    effectiveTarget: TextAddress;
}
/**
 * Resolves an optional TextAddress target to an absolute ProseMirror insertion position.
 *
 * Uses block-level lookup so ALL block types (paragraphs, tables, images, etc.)
 * are addressable — not just text blocks.
 *
 * When target is omitted, falls back to end-of-document insertion.
 */
export declare function resolveInsertTarget(editor: Editor, target?: TextAddress): ResolvedInsertTarget;
/**
 * Resolves a required TextAddress target for structural replace operations.
 *
 * Resolves to the FULL block node range. This ensures tr.replaceWith
 * replaces the entire block — not just its text content.
 */
export declare function resolveReplaceTarget(editor: Editor, target: TextAddress): ResolvedReplaceTarget;
//# sourceMappingURL=target-resolver.d.ts.map