import { SectionHeaderFooterKind, SectionHeaderFooterVariant } from '@superdoc/document-api';
import { Editor } from '../../core/Editor';
interface HeaderFooterVariantIds {
    default?: string | null;
    first?: string | null;
    even?: string | null;
    odd?: string | null;
    ids?: string[];
    titlePg?: boolean;
}
export interface ConverterWithHeaderFooterParts {
    convertedXml?: Record<string, unknown>;
    headers?: Record<string, unknown>;
    footers?: Record<string, unknown>;
    headerIds?: HeaderFooterVariantIds;
    footerIds?: HeaderFooterVariantIds;
    headerFooterModified?: boolean;
    documentModified?: boolean;
}
export interface CreateHeaderFooterPartInput {
    kind: SectionHeaderFooterKind;
    variant: SectionHeaderFooterVariant;
    sourceRefId?: string;
}
export interface CreateHeaderFooterPartResult {
    refId: string;
    relationshipTarget: string;
}
export interface HeaderFooterRelationshipLookupInput {
    kind: SectionHeaderFooterKind;
    refId: string;
}
export declare function hasHeaderFooterRelationship(converter: ConverterWithHeaderFooterParts, input: HeaderFooterRelationshipLookupInput): boolean;
export declare function createHeaderFooterPart(editor: Editor, input: CreateHeaderFooterPartInput): CreateHeaderFooterPartResult;
export {};
//# sourceMappingURL=header-footer-parts.d.ts.map