/**
 * Replace step.
 * @param {import('prosemirror-state').EditorState} options.state Editor state.
 * @param {import('prosemirror-state').Transaction} options.tr Transaction.
 * @param {import('prosemirror-transform').ReplaceStep} options.step Step.
 * @param {import('prosemirror-state').Transaction} options.newTr New transaction.
 * @param {import('prosemirror-transform').Mapping} options.map Map.
 * @param {import('prosemirror-model').Node} options.doc Doc.
 * @param {object} options.user User object ({ name, email }).
 * @param {string} options.date Date.
 * @param {import('prosemirror-transform').ReplaceStep} options.originalStep Original step.
 * @param {number} options.originalStepIndex Original step index.
 */
export declare const replaceStep: ({ state, tr, step, newTr, map, user, date, originalStep, originalStepIndex }: {
    state: any;
    tr: any;
    step: any;
    newTr: any;
    map: any;
    user: any;
    date: any;
    originalStep: any;
    originalStepIndex: any;
}) => void;
//# sourceMappingURL=replaceStep.d.ts.map