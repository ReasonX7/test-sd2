/**
 * @param {Object} params
 * @returns {Object|null}
 */
export declare function handleAnnotationNode(params: any): {
    type: string;
    text: string;
    attrs: any;
    marks: any[] | undefined;
} | null;
/**
 * Marks for annotations need to be converted to attributes
 * @param {Object} content The sdtContent node
 * @returns {Object} The attributes object
 */
export declare const parseAnnotationMarks: (content?: {}) => {
    attrs?: undefined;
    marks?: undefined;
} | {
    attrs: {};
    marks: any[];
};
export declare function getAttrsFromElements({ sdtPr, tag, alias, sdtId }: {
    sdtPr: any;
    tag: any;
    alias: any;
    sdtId: any;
}): {
    type: any;
    fieldId: any;
    displayLabel: any;
    fieldType: any;
    fieldColor: any;
    multipleImage: boolean;
    fontFamily: any;
    fontSize: any;
    textColor: any;
    textHighlight: any;
    sdtId: any;
};
//# sourceMappingURL=handle-annotation-node.d.ts.map