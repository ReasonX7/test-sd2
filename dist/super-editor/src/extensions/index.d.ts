import { History } from './history/index';
import { Color } from './color/index';
import { FontFamily } from './font-family/index';
import { FontSize } from './font-size/index';
import { LetterSpacing } from './letter-spacing/index';
import { TextAlign } from './text-align/index';
import { FormatCommands } from './format-commands/index';
import { DropCursor } from './dropcursor/index';
import { Gapcursor } from './gapcursor/index';
import { Collaboration } from './collaboration/index';
import { CollaborationCursor } from './collaboration-cursor/index';
import { AiPlugin, AiMark, AiAnimationMark, AiLoaderNode } from './ai/index';
import { StructuredContentCommands, StructuredContent, StructuredContentBlock, DocumentSection } from './structured-content/index';
import { Document } from './document/index';
import { Text } from './text/index';
import { Run } from './run/index';
import { Paragraph } from './paragraph/index';
import { Heading } from './heading/index';
import { CommentRangeStart, CommentRangeEnd, CommentReference, CommentsMark, CommentsPlugin } from './comment/index';
import { FootnoteReference } from './footnote/index';
import { EndnoteReference } from './endnote/index';
import { TabNode } from './tab/index';
import { LineBreak, HardBreak } from './line-break/index';
import { Table } from './table/index';
import { TableHeader } from './table-header/index';
import { TableRow } from './table-row/index';
import { TableCell } from './table-cell/index';
import { FieldAnnotation, fieldAnnotationHelpers } from './field-annotation/index';
import { Image } from './image/index';
import { BookmarkStart, BookmarkEnd } from './bookmarks/index';
import { Mention } from './mention/index';
import { BlockNode } from './block-node/index';
import { TocPageNumber } from './table-of-contents/index';
import { DocumentIndex } from './document-index/index';
import { VectorShape } from './vector-shape/index';
import { ShapeGroup } from './shape-group/index';
import { Chart } from './chart/index';
import { PassthroughBlock, PassthroughInline } from './passthrough/index';
import { IndexEntry } from './index-entry/index';
import { TableOfContentsEntry } from './table-of-contents-entry/index';
import { CrossReference } from './cross-reference/index';
import { SequenceField } from './sequence-field/index';
import { Citation } from './citation/index';
import { Bibliography } from './bibliography/index';
import { AuthorityEntry } from './authority-entry/index';
import { TableOfAuthorities } from './table-of-authorities/index';
import { TextStyle } from './text-style/text-style';
import { Bold } from './bold/index';
import { Italic } from './italic/index';
import { Underline } from './underline/index';
import { Highlight } from './highlight/index';
import { Strike } from './strike/index';
import { TrackInsert, TrackDelete, TrackFormat, TrackChanges, trackChangesHelpers } from './track-changes/index';
import { TextTransform } from './text-transform/index';
import { Placeholder } from './placeholder/index';
import { PopoverPlugin } from './popover-plugin/index';
import { Search } from './search/index';
import { NodeResizer } from './noderesizer/index';
import { CustomSelection } from './custom-selection/index';
import { PermissionRanges } from './permission-ranges/index';
import { EditorExtension } from '../core/types/EditorConfig';
declare const getRichTextExtensions: () => (import('../core').Extension<{}, Record<string, never>> | import('../core').Extension<{}, {
    storedStyle: null;
}> | import('../core').Node<{}, Record<string, never>, Record<string, unknown>> | import('../core').Mark<{
    htmlAttributes: {};
}, Record<string, never>, {
    styleId: unknown;
    vertAlign: unknown;
    position: unknown;
}> | import('../core').Mark<{
    htmlAttributes: {};
}, Record<string, never>, {
    value: unknown;
}> | import('../core').Mark<{
    htmlAttributes: {};
}, Record<string, never>, {
    underlineType: unknown;
    underlineColor: unknown;
    underlineThemeColor: unknown;
    underlineThemeTint: unknown;
    underlineThemeShade: unknown;
}> | import('../core').Mark<{
    htmlAttributes: {};
}, Record<string, never>, {
    color: unknown;
}> | import('../core').Mark<{
    protocols: string[];
    htmlAttributes: {
        target: null;
        rel: string;
        class: null;
        title: null;
    };
}, Record<string, never>, {
    href: unknown;
    target: unknown;
    rel: unknown;
    rId: unknown;
    text: unknown;
    name: unknown;
    history: unknown;
    anchor: unknown;
    docLocation: unknown;
    tooltip: unknown;
}> | import('../core').Mark<{
    htmlAttributes: {
        class: string;
    };
}, Record<string, never>, {
    id: unknown;
    author: unknown;
    authorEmail: unknown;
    authorImage: unknown;
    date: unknown;
    importedAuthor: unknown;
}>)[];
declare const getStarterExtensions: () => EditorExtension[];
export { History, Heading, Document, Text, Run, Paragraph, CommentRangeStart, CommentRangeEnd, CommentReference, FootnoteReference, EndnoteReference, TabNode, LineBreak, HardBreak, Bold, Italic, Underline, Highlight, Strike, Color, FontFamily, FontSize, LetterSpacing, TextAlign, TextStyle, FormatCommands, CommentsPlugin, Gapcursor, Table, TableRow, TableCell, TableHeader, DocumentIndex, IndexEntry, TableOfContentsEntry, TocPageNumber, Placeholder, DropCursor, BlockNode, FieldAnnotation, fieldAnnotationHelpers, Image, BookmarkStart, BookmarkEnd, PopoverPlugin, Mention, Collaboration, CollaborationCursor, TrackChanges, TrackInsert, TrackDelete, TrackFormat, CommentsMark, trackChangesHelpers, getStarterExtensions, getRichTextExtensions, AiMark, AiAnimationMark, AiLoaderNode, AiPlugin, Search, StructuredContent, StructuredContentBlock, StructuredContentCommands, DocumentSection, NodeResizer, CustomSelection, TextTransform, VectorShape, ShapeGroup, Chart, PassthroughInline, PassthroughBlock, PermissionRanges, CrossReference, SequenceField, Citation, Bibliography, AuthorityEntry, TableOfAuthorities, };
//# sourceMappingURL=index.d.ts.map