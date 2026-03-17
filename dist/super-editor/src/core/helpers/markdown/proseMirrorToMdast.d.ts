import { Node as PmNode } from '../../../../../../node_modules/.pnpm/prosemirror-model@1.25.4/node_modules/prosemirror-model/dist/index.js';
import { Root } from 'mdast';
import { Editor } from '../../Editor';
/**
 * Convert a ProseMirror document node into an mdast Root node.
 *
 * @param doc - The ProseMirror doc node.
 * @param editor - Editor instance (needed for list definition lookups).
 * @returns An mdast Root suitable for remark-stringify.
 */
export declare function proseMirrorDocToMdast(doc: PmNode, editor: Editor): Root;
//# sourceMappingURL=proseMirrorToMdast.d.ts.map