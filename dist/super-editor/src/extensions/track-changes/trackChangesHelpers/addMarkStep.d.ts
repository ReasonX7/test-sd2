/**
 * Add mark step.
 * @param {import('prosemirror-state').EditorState} options.state Editor state.
 * @param {import('prosemirror-state').Transaction} options.tr Transaction.
 * @param {import('prosemirror-transform').AddMarkStep} options.step Step.
 * @param {import('prosemirror-state').Transaction} options.newTr New transaction.
 * @param {import('prosemirror-transform').Mapping} options.map Map.
 * @param {import('prosemirror-model').Node} options.doc Doc.
 * @param {object} options.user User object ({ name, email }).
 * @param {string} options.date Date.
 */
export declare const addMarkStep: ({ state, step, newTr, doc, user, date }: {
    state: any;
    step: any;
    newTr: any;
    doc: any;
    user: any;
    date: any;
}) => void;
//# sourceMappingURL=addMarkStep.d.ts.map