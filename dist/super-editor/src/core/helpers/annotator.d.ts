/**
 * Get the field attributes based on the field type and value
 *
 * @param {Object} field The field node
 * @param {Object} value The value we want to annotate the field with
 * @returns
 */
export declare const getFieldAttrs: (field: any, value: any, input: any) => any;
/**
 * Pre-process tables in the document to generate rows from annotations if necessary
 *
 * @param {Object} param0 Options used to drive the table processing.
 * @param {import('prosemirror-state').EditorState} param0.state The current editor state.
 * @param {import('prosemirror-state').Transaction} param0.tr Transaction that is mutated with generated rows.
 * @param {Array} param0.annotationValues The annotation values to process
 */
export declare const processTables: ({ state, tr, annotationValues }: {
    state: any;
    tr: any;
    annotationValues: any;
}) => any;
/**
 * Get all header and footer editors from the editor instance
 * @param {Editor} editor The editor instance
 * @returns {Object[]} An array of header and footer editors
 */
export declare const getAllHeaderFooterEditors: () => never[];
export declare const annotateDocument: ({ annotationValues, hiddenFieldIds, removeEmptyFields, schema, tr, }: {
    annotationValues?: never[] | undefined;
    hiddenFieldIds?: never[] | undefined;
    removeEmptyFields?: boolean | undefined;
    schema: any;
    tr: any;
}) => any;
export declare const AnnotatorHelpers: {
    getFieldAttrs: (field: any, value: any, input: any) => any;
    processTables: ({ state, tr, annotationValues }: {
        state: any;
        tr: any;
        annotationValues: any;
    }) => any;
    annotateDocument: ({ annotationValues, hiddenFieldIds, removeEmptyFields, schema, tr, }: {
        annotationValues?: never[] | undefined;
        hiddenFieldIds?: never[] | undefined;
        removeEmptyFields?: boolean | undefined;
        schema: any;
        tr: any;
    }) => any;
    annotateHeadersAndFooters: () => void;
    getAllHeaderFooterEditors: () => never[];
};
//# sourceMappingURL=annotator.d.ts.map