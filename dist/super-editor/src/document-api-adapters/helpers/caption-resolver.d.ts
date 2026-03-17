import { Node as ProseMirrorNode } from '../../../../../node_modules/.pnpm/prosemirror-model@1.25.4/node_modules/prosemirror-model/dist/index.js';
import { CaptionAddress, CaptionDomain, CaptionInfo, DiscoveryItem } from '@superdoc/document-api';
export interface ResolvedCaption {
    node: ProseMirrorNode;
    pos: number;
    nodeId: string;
    label: string;
    number: string;
    text: string;
    instruction: string;
}
export declare function findAllCaptions(doc: ProseMirrorNode): ResolvedCaption[];
export declare function resolveCaptionTarget(doc: ProseMirrorNode, target: CaptionAddress): ResolvedCaption;
export declare function extractCaptionInfo(resolved: ResolvedCaption): CaptionInfo;
export declare function buildCaptionDiscoveryItem(resolved: ResolvedCaption, evaluatedRevision: string): DiscoveryItem<CaptionDomain>;
//# sourceMappingURL=caption-resolver.d.ts.map