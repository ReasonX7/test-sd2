import { Node as ProseMirrorNode } from '../../../../../node_modules/.pnpm/prosemirror-model@1.25.4/node_modules/prosemirror-model/dist/index.js';
import { Editor } from '../../core/Editor';
import { CitationAddress, CitationSourceAddress, BibliographyAddress, CitationDomain, CitationInfo, BibliographyInfo, DiscoveryItem } from '@superdoc/document-api';
export interface ResolvedCitation {
    node: ProseMirrorNode;
    pos: number;
    sourceIds: string[];
    locale: string | null;
    resolvedText: string;
    blockId: string;
}
export interface ResolvedBibliography {
    node: ProseMirrorNode;
    pos: number;
    nodeId: string;
}
export declare function findAllCitations(doc: ProseMirrorNode): ResolvedCitation[];
export declare function resolveCitationTarget(doc: ProseMirrorNode, target: CitationAddress): ResolvedCitation;
export declare function extractCitationInfo(doc: ProseMirrorNode, resolved: ResolvedCitation): CitationInfo;
export declare function buildCitationDiscoveryItem(doc: ProseMirrorNode, resolved: ResolvedCitation, evaluatedRevision: string): DiscoveryItem<CitationDomain>;
export declare function findAllBibliographies(doc: ProseMirrorNode): ResolvedBibliography[];
export declare function resolveBibliographyTarget(doc: ProseMirrorNode, target: BibliographyAddress): ResolvedBibliography;
export declare function extractBibliographyInfo(resolved: ResolvedBibliography): BibliographyInfo;
export declare function buildBibliographyDiscoveryItem(resolved: ResolvedBibliography, evaluatedRevision: string): DiscoveryItem<BibliographyInfo>;
export interface CitationSourceRecord {
    tag: string;
    type: string;
    fields: Record<string, unknown>;
}
export declare function getSourcesFromConverter(editor: Editor): CitationSourceRecord[];
export declare function resolveSourceTarget(editor: Editor, target: CitationSourceAddress): CitationSourceRecord;
//# sourceMappingURL=citation-resolver.d.ts.map