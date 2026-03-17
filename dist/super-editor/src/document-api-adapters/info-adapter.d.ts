import { DocumentInfo, InfoInput } from '@superdoc/document-api';
import { Editor } from '../core/Editor';
/**
 * Build `doc.info` payload from engine-backed find/getText adapters.
 *
 * This keeps `document-api` engine-agnostic while centralizing composition
 * logic in the super-editor adapter layer.
 */
export declare function infoAdapter(editor: Editor, _input: InfoInput): DocumentInfo;
//# sourceMappingURL=info-adapter.d.ts.map