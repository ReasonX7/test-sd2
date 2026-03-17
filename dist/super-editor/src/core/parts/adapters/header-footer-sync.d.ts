import { Editor } from '../../Editor';
import { PartId } from '../types';
interface SubEditor {
    schema?: unknown;
    getUpdatedJson?: () => unknown;
    isDestroyed?: boolean;
}
/**
 * Resolve a relationship ID (e.g., 'rId7') to its OOXML part path (e.g., 'word/header1.xml').
 */
export declare function resolvePartIdFromSectionId(editor: Editor, sectionId: string): PartId | null;
/**
 * Resolve a part path (e.g., 'word/header1.xml') to its relationship ID (e.g., 'rId7')
 * by scanning a rels XML JSON structure.
 *
 * This is the reverse of `resolvePartIdFromSectionId`.
 */
export declare function resolveRIdFromRelsData(relsData: unknown, partId: string): string | null;
/**
 * Resolve the relationship ID for a header/footer part, trying multiple sources.
 *
 * 1. `relsData` — pre-decoded rels XML JSON (e.g., from a Yjs parts map envelope)
 * 2. Editor's converter `convertedXml` (local cache)
 *
 * Returns null if no matching relationship is found in either source.
 */
export declare function resolveHeaderFooterRId(partId: string, relsData: unknown | null, editor?: Editor): string | null;
/**
 * Export a sub-editor's current state to OOXML JSON and commit via mutatePart.
 *
 * Called on sub-editor blur. The parts publisher picks up the
 * `partChanged` event and writes to Yjs automatically.
 */
export declare function exportSubEditorToPart(mainEditor: Editor, subEditor: SubEditor, sectionId: string, type: 'header' | 'footer'): boolean;
/**
 * Register descriptors for all existing header/footer parts in convertedXml.
 *
 * Called during editor initialization to ensure descriptors exist for
 * all header/footer parts that were loaded from the document.
 */
export declare function registerExistingHeaderFooterDescriptors(editor: Editor): void;
export {};
//# sourceMappingURL=header-footer-sync.d.ts.map