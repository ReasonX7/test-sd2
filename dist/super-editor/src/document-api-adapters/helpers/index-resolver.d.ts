import { Node as ProseMirrorNode } from '../../../../../node_modules/.pnpm/prosemirror-model@1.25.4/node_modules/prosemirror-model/dist/index.js';
import { IndexAddress, IndexEntryAddress, IndexConfig, IndexDomain, IndexEntryDomain, IndexInfo, IndexEntryInfo, DiscoveryItem } from '@superdoc/document-api';
export interface ResolvedIndex {
    node: ProseMirrorNode;
    pos: number;
    nodeId: string;
}
export interface ResolvedIndexEntry {
    node: ProseMirrorNode;
    pos: number;
    instruction: string;
    blockId: string;
}
export declare function findAllIndexNodes(doc: ProseMirrorNode): ResolvedIndex[];
export declare function resolveIndexTarget(doc: ProseMirrorNode, target: IndexAddress): ResolvedIndex;
export declare function extractIndexInfo(node: ProseMirrorNode): IndexInfo;
export declare function buildIndexDiscoveryItem(resolved: ResolvedIndex, evaluatedRevision: string): DiscoveryItem<IndexDomain>;
export declare function findAllIndexEntries(doc: ProseMirrorNode): ResolvedIndexEntry[];
export declare function resolveIndexEntryTarget(doc: ProseMirrorNode, target: IndexEntryAddress): ResolvedIndexEntry;
export declare function extractIndexEntryInfo(doc: ProseMirrorNode, resolved: ResolvedIndexEntry): IndexEntryInfo;
export declare function buildIndexEntryDiscoveryItem(doc: ProseMirrorNode, resolved: ResolvedIndexEntry, evaluatedRevision: string): DiscoveryItem<IndexEntryDomain>;
export declare function parseIndexInstruction(instruction: string): IndexConfig;
//# sourceMappingURL=index-resolver.d.ts.map