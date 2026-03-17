/**
 *
 * @param property
 * @returns {PmMarkJson[]}
 */
export declare function parseMarks(property: any, unknownMarks?: never[], docx?: null): any[];
export declare function handleStyleChangeMarksV2(rPrChange: any, currentMarks: any, params: any): {
    type: string;
    attrs: {
        before: any[];
        after: any[];
        id: any;
        date: any;
        author: any;
        authorEmail: any;
    };
}[];
/**
 *
 * @param {XmlNode} rPr
 * @param {PmMarkJson[]} currentMarks
 * @returns {PmMarkJson[]} a trackMarksMark, or an empty array
 */
export declare function handleStyleChangeMarks(rPr: any, currentMarks: any): {
    type: string;
    attrs: {
        before: any[];
        after: any[];
        id: any;
        date: any;
        author: any;
        authorEmail: any;
    };
}[];
/**
 *
 * @param {PmMarkJson[]} marks
 * @returns {PmMarkJson[]}
 */
export declare function createImportMarks(marks: any): any[];
/**
 *
 * @param {string} markType
 * @param attributes
 * @returns {*}
 */
export declare function getMarkValue(markType: any, attributes: any, docx: any): any;
export declare function getFontFamilyValue(attributes: any, docx: any): any;
export declare function getIndentValue(attributes: any): string | null;
export declare function getLineHeightValue(attributes: any): string | null;
export declare function getHighLightValue(attributes: any): string | null;
export declare function getStrikeValue(attributes: any): "0" | "1";
//# sourceMappingURL=markImporter.d.ts.map