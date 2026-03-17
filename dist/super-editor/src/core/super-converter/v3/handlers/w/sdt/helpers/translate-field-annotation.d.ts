/**
 * Translate a field annotation node
 * @param {Object} params - The parameters for translation.
 * @returns {Object} The XML representation.
 */
export declare function translateFieldAnnotation(params: any): any;
/**
 * Returns node handler based on annotation type
 *
 * @param {String} annotationType
 * @returns {Function} handler for provided annotation type
 */
export declare function getTranslationByAnnotationType(annotationType: any, annotationFieldType: any): any;
/**
 * Translates text annotations
 * @param {Object} params
 * @returns {Object}
 */
export declare function prepareTextAnnotation(params: any): {
    name: string;
    elements: any[];
};
/**
 * Translates image annotations
 * @param {Object} params
 * @param {Object} imageSize Object contains width and height for image in EMU
 * @returns {Object} The translated image node
 */
export declare function prepareImageAnnotation(params: any, imageSize: any): any;
/**
 * Translates checkbox annotations
 * @param {Object} params
 * @returns {Object} The translated checkbox node
 */
export declare function prepareCheckboxAnnotation(params: any): {
    name: string;
    elements: any[];
};
/**
 * Translates html annotations
 * @param {Object} params
 * @returns {Object} The translated html node
 */
export declare function prepareHtmlAnnotation(params: any): {
    name: string;
    elements: any[];
};
/**
 * Translates URL annotations
 * @param {Object} params
 * @returns {Object} The translated URL node
 */
export declare function prepareUrlAnnotation(params: any): any;
export declare function translateFieldAttrsToMarks(attrs?: {}): ({
    type: string;
    attrs: {
        fontFamily: any;
        fontSize?: undefined;
        color?: undefined;
    };
} | {
    type: string;
    attrs: {
        fontSize: any;
        fontFamily?: undefined;
        color?: undefined;
    };
} | {
    type: string;
    attrs: {
        fontFamily?: undefined;
        fontSize?: undefined;
        color?: undefined;
    };
} | {
    type: string;
    attrs: {
        color: any;
        fontFamily?: undefined;
        fontSize?: undefined;
    };
})[];
export declare function applyMarksToHtmlAnnotation(state: any, marks: any): any;
/**
 * Get the JSON representation of the field highlight
 * @param {string} fieldsHighlightColor - The highlight color for the field. Must be valid HEX.
 * @returns {Object} The JSON representation of the field highlight
 */
export declare function getFieldHighlightJson(fieldsHighlightColor: any): {
    name: string;
    elements: {
        name: string;
        attributes: {
            'w:fill': string;
            'w:color': string;
            'w:val': string;
        };
    }[];
} | null;
//# sourceMappingURL=translate-field-annotation.d.ts.map