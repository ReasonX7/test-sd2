/**
 * Fallback backspace for fragmented run structures.
 *
 * Prevents the browser from handling backspace natively inside run-based
 * paragraphs, where the hidden ProseMirror DOM is too fragmented for
 * reliable contenteditable editing. Scans backward across all runs in the
 * containing paragraph to find and delete one character via a PM transaction.
 *
 * Placed after the specialized handlers (backspaceSkipEmptyRun,
 * backspaceNextToRun) in the keymap chain so it only fires when they bail.
 *
 * @returns {import('@core/commands/types').Command}
 */
export declare const backspaceAcrossRuns: () => ({ state, tr, dispatch }: {
    state: any;
    tr: any;
    dispatch: any;
}) => boolean;
//# sourceMappingURL=backspaceAcrossRuns.d.ts.map