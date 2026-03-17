import { Editor } from '../../core/Editor';
import { ListsApplyTemplateInput, ListsApplyPresetInput, ListsSetTypeInput, ListsCaptureTemplateInput, ListsCaptureTemplateResult, ListsSetLevelNumberingInput, ListsSetLevelBulletInput, ListsSetLevelPictureBulletInput, ListsSetLevelAlignmentInput, ListsSetLevelIndentsInput, ListsSetLevelTrailingCharacterInput, ListsSetLevelMarkerFontInput, ListsClearLevelOverridesInput, ListsMutateItemResult, MutationOptions } from '@superdoc/document-api';
export declare function listsApplyTemplateWrapper(editor: Editor, input: ListsApplyTemplateInput, options?: MutationOptions): ListsMutateItemResult;
export declare function listsApplyPresetWrapper(editor: Editor, input: ListsApplyPresetInput, options?: MutationOptions): ListsMutateItemResult;
export declare function listsSetTypeWrapper(editor: Editor, input: ListsSetTypeInput, options?: MutationOptions): ListsMutateItemResult;
export declare function listsCaptureTemplateWrapper(editor: Editor, input: ListsCaptureTemplateInput): ListsCaptureTemplateResult;
export declare function listsSetLevelNumberingWrapper(editor: Editor, input: ListsSetLevelNumberingInput, options?: MutationOptions): ListsMutateItemResult;
export declare function listsSetLevelBulletWrapper(editor: Editor, input: ListsSetLevelBulletInput, options?: MutationOptions): ListsMutateItemResult;
export declare function listsSetLevelPictureBulletWrapper(editor: Editor, input: ListsSetLevelPictureBulletInput, options?: MutationOptions): ListsMutateItemResult;
export declare function listsSetLevelAlignmentWrapper(editor: Editor, input: ListsSetLevelAlignmentInput, options?: MutationOptions): ListsMutateItemResult;
export declare function listsSetLevelIndentsWrapper(editor: Editor, input: ListsSetLevelIndentsInput, options?: MutationOptions): ListsMutateItemResult;
export declare function listsSetLevelTrailingCharacterWrapper(editor: Editor, input: ListsSetLevelTrailingCharacterInput, options?: MutationOptions): ListsMutateItemResult;
export declare function listsSetLevelMarkerFontWrapper(editor: Editor, input: ListsSetLevelMarkerFontInput, options?: MutationOptions): ListsMutateItemResult;
export declare function listsClearLevelOverridesWrapper(editor: Editor, input: ListsClearLevelOverridesInput, options?: MutationOptions): ListsMutateItemResult;
//# sourceMappingURL=lists-formatting-wrappers.d.ts.map