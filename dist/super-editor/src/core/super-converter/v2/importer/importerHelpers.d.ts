/**
 *
 * @param {XmlNode} node
 * @returns {{elements: *, attributes: {}, marks: *}}
 *
 */
export declare function parseProperties(node: any): {
    elements: any;
    attributes: any;
    marks: any[];
    unknownMarks: any[];
};
/**
 *
 * @param {XmlNode} element
 * @returns {*}
 */
export declare function getElementName(element: any): any;
export declare const isPropertiesElement: (element: any) => boolean;
/**
 *
 * @param {XmlNode[]} elements
 * @returns {*}
 */
export declare function hasTextNode(elements: any): any;
//# sourceMappingURL=importerHelpers.d.ts.map