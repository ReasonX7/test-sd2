/**
 * Handle a ReplaceAroundStep in tracked changes mode.
 *
 * ReplaceAroundStep is ProseMirror's structural "change wrapper" operation
 * (e.g. lifting content out of a list item, changing block type). In tracked
 * changes mode we must never silently apply structural changes — they would
 * alter paragraph properties (numbering, font, alignment) without tracking.
 *
 * For backspace/delete, the user's intent is to delete a character, not change
 * paragraph structure. We convert the step to a tracked single-character
 * deletion using the existing replaceStep handler.
 *
 * @param {object} options
 * @param {import('prosemirror-state').EditorState} options.state
 * @param {import('prosemirror-state').Transaction} options.tr
 * @param {import('prosemirror-transform').ReplaceAroundStep} options.step
 * @param {import('prosemirror-state').Transaction} options.newTr
 * @param {import('prosemirror-transform').Mapping} options.map
 * @param {import('prosemirror-model').Node} options.doc
 * @param {object} options.user
 * @param {string} options.date
 * @param {import('prosemirror-transform').Step} options.originalStep
 * @param {number} options.originalStepIndex
 */
export declare const replaceAroundStep: ({ state, tr, step, newTr, map, doc, user, date, originalStep, originalStepIndex, }: {
    state: any;
    tr: any;
    step: any;
    newTr: any;
    map: any;
    doc: any;
    user: any;
    date: any;
    originalStep: any;
    originalStepIndex: any;
}) => void;
//# sourceMappingURL=replaceAroundStep.d.ts.map