/**
 * Restart numbering for the current list by setting a startOverride on the
 * existing w:num definition.
 *
 * This uses the OOXML-correct pattern: w:lvlOverride/w:startOverride on the
 * existing w:num. Paragraphs keep their numId — only the definition is mutated.
 * This preserves list identity, makes join possible, and produces correct OOXML
 * on export.
 *
 * Note: This command is being replaced by `lists.setValue` in SD-1272 Phase 3.
 */
export declare const restartNumbering: ({ editor, tr, state, dispatch }: {
    editor: any;
    tr: any;
    state: any;
    dispatch: any;
}) => boolean;
//# sourceMappingURL=restartNumbering.d.ts.map