import { Node as ProseMirrorNode } from '../../../../../node_modules/.pnpm/prosemirror-model@1.25.4/node_modules/prosemirror-model/dist/index.js';
import { FieldAddress, FieldDomain, FieldInfo, DiscoveryItem } from '@superdoc/document-api';
export interface ResolvedField {
    pos: number;
    blockId: string;
    occurrenceIndex: number;
    nestingDepth: number;
    instruction: string;
    fieldType: string;
    resolvedText: string;
}
export declare function findAllFields(doc: ProseMirrorNode): ResolvedField[];
export declare function resolveFieldTarget(doc: ProseMirrorNode, target: FieldAddress): ResolvedField;
export declare function extractFieldInfo(resolved: ResolvedField): FieldInfo;
export declare function buildFieldDiscoveryItem(resolved: ResolvedField, evaluatedRevision: string): DiscoveryItem<FieldDomain>;
//# sourceMappingURL=field-resolver.d.ts.map