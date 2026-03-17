import { isNodeType, assertNodeType } from './core/types/NodeAttributesMap';
import { isMarkType } from './core/types/MarkAttributesMap';
import { defineNode } from './core/defineNode';
import { defineMark } from './core/defineMark';
import { SuperConverter } from './core/super-converter/SuperConverter';
import { getMarksFromSelection } from './core/helpers/getMarksFromSelection';
import { getActiveFormatting } from './core/helpers/getActiveFormatting';
import { getStarterExtensions, getRichTextExtensions } from './extensions/index';
import { SuperToolbar } from './components/toolbar/super-toolbar';
import { DocxZipper, helpers, Node, Attribute } from './core/index';
import { Editor } from './core/Editor';
import { PresentationEditor } from './core/presentation-editor/index';
import { createZip } from './core/super-converter/zipper';
import { getAllowedImageDimensions } from './extensions/image/imageHelpers/processUploadedImage';
import { Extension } from './core/Extension';
import { Plugin, PluginKey } from '../../../node_modules/.pnpm/prosemirror-state@1.4.4/node_modules/prosemirror-state/dist/index.js';
import { Mark } from './core/Mark';
import { default as ContextMenu } from './components/context-menu/ContextMenu.vue';
import { default as BasicUpload } from '@superdoc/common/components/BasicUpload.vue';
import { default as SuperEditor } from './components/SuperEditor.vue';
import { default as Toolbar } from './components/toolbar/Toolbar.vue';
import { default as SuperInput } from './components/SuperInput.vue';
import { default as AIWriter } from './components/toolbar/AIWriter.vue';
import { TrackChangesBasePluginKey } from './extensions/track-changes/plugins/index';
import { CommentsPluginKey, createOrUpdateTrackedChangeComment } from './extensions/comment/comments-plugin';
import { AnnotatorHelpers } from './core/helpers/annotator';
import { SectionHelpers } from './extensions/structured-content/document-section/index';
import { registeredHandlers } from './core/super-converter/v3/handlers/index';
import { Decoration, DecorationSet } from '../../../node_modules/.pnpm/prosemirror-view@1.41.5/node_modules/prosemirror-view/dist/index.js';
/** @deprecated Use ContextMenu instead */
declare const SlashMenu: import('vue').DefineComponent<import('vue').ExtractPropTypes<{
    editor: {
        type: ObjectConstructor;
        required: true;
    };
    openPopover: {
        type: FunctionConstructor;
        required: true;
    };
    closePopover: {
        type: FunctionConstructor;
        required: true;
    };
}>, {}, {}, {}, {}, import('vue').ComponentOptionsMixin, import('vue').ComponentOptionsMixin, {}, string, import('vue').PublicProps, Readonly<import('vue').ExtractPropTypes<{
    editor: {
        type: ObjectConstructor;
        required: true;
    };
    openPopover: {
        type: FunctionConstructor;
        required: true;
    };
    closePopover: {
        type: FunctionConstructor;
        required: true;
    };
}>> & Readonly<{}>, {}, {}, {}, {}, string, import('vue').ComponentProvideOptions, true, {
    menuRef: HTMLDivElement;
    searchInput: HTMLInputElement;
}, any>;
import * as fieldAnnotationHelpers from './extensions/field-annotation/fieldAnnotationHelpers/index';
import * as trackChangesHelpers from './extensions/track-changes/trackChangesHelpers/index';
declare const Extensions: {
    Node: typeof Node;
    Attribute: typeof Attribute;
    Extension: typeof Extension;
    Mark: typeof Mark;
    Plugin: typeof Plugin;
    PluginKey: typeof PluginKey;
    Decoration: typeof Decoration;
    DecorationSet: typeof DecorationSet;
};
export type { Comment, CommentsPayload, FontsResolvedPayload, SuperElement, PaginationPayload, SuperFont, SuperFontSupportInfo, } from './core/types/EditorEvents';
/**
 * Exported classes and components.
 * @module exports
 * @see SuperConverter
 * @see SuperEditor
 * @see Toolbar
 * @see AIWriter
 */
export { 
/** @internal */
SuperConverter, 
/** @internal */
DocxZipper, SuperToolbar, Editor, 
/** @internal */
PresentationEditor, SuperEditor, 
/** @internal */
SuperInput, 
/** @internal */
BasicUpload, Toolbar, AIWriter, ContextMenu, SlashMenu, helpers, fieldAnnotationHelpers, trackChangesHelpers, 
/** @internal */
AnnotatorHelpers, SectionHelpers, 
/** @internal */
getMarksFromSelection, 
/** @internal */
getActiveFormatting, getStarterExtensions, 
/** @internal */
getRichTextExtensions, createZip, 
/** @internal */
getAllowedImageDimensions, 
/** @internal */
registeredHandlers, Extensions, 
/** @internal */
TrackChangesBasePluginKey, 
/** @internal */
CommentsPluginKey, 
/** @internal */
createOrUpdateTrackedChangeComment, isNodeType, assertNodeType, isMarkType, defineNode, defineMark, };
/**
 * index.d.ts
 */
/**
 * Main type declarations for @superdoc/super-editor
 * This file provides TypeScript types for the JavaScript exports in index.js
 */
//# sourceMappingURL=index.d.ts.map