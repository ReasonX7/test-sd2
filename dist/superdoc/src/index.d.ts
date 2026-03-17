/** Document MIME type constants */
declare const DOCX: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
declare const PDF: 'application/pdf';
declare const HTML: 'text/html';
declare function getFileObject(fileUrl: string, name: string, type: string): Promise<File>;
declare function compareVersions(version1: string, version2: string): -1 | 0 | 1;
/** URL to the blank DOCX template */
declare const BlankDOCX: string;
import { SuperConverter, Editor, getRichTextExtensions, createZip, Extensions, registeredHandlers, helpers as superEditorHelpers, fieldAnnotationHelpers, trackChangesHelpers, AnnotatorHelpers, SectionHelpers } from '../../super-editor/src/index.js';
import { default as BlankDOCX } from '@superdoc/common/data/blank.docx?url';
import { getSchemaIntrospection } from './helpers/schema-introspection';
export { SuperDoc } from './core/SuperDoc';
export { BlankDOCX, getFileObject, compareVersions, Editor, getRichTextExtensions, getSchemaIntrospection, DOCX, PDF, HTML, superEditorHelpers, fieldAnnotationHelpers, trackChangesHelpers, AnnotatorHelpers, SectionHelpers, SuperConverter, createZip, Extensions, 
/** @internal */
registeredHandlers, };
//# sourceMappingURL=index.d.ts.map