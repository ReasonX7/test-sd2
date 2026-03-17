/**
 * Decodes image into export XML
 * @typedef {Object} ExportParams
 * @property {Object} node JSON node to translate (from PM schema)
 * @property {Object} bodyNode The stored body node to restore, if available
 * @property {Object[]} relationships The relationships to add to the document
 * @returns {Object} The XML representation.
 */
export declare const translateImageNode: (params: any) => {
    name: string;
    elements: any[];
} | {
    attributes: any;
    elements: ({
        elements?: ({
            name: string;
            attributes: {
                'r:id': any;
            };
        } | {
            name: string;
            elements: {
                name: string;
                attributes: {
                    uri: string;
                };
                elements: {
                    name: string;
                    attributes: {
                        'xmlns:adec': string;
                        val: string;
                    };
                }[];
            }[];
        })[] | undefined;
        name: string;
        attributes: {
            id: any;
            name: any;
        };
    } | {
        name: string;
        attributes: {
            cx: any;
            cy: any;
            'xmlns:a'?: undefined;
        };
        elements?: undefined;
    } | {
        name: string;
        attributes: {
            l: number;
            t: number;
            r: number;
            b: number;
        };
        elements?: undefined;
    } | {
        name: string;
        elements: {
            name: string;
            attributes: {
                noChangeAspect?: number | undefined;
                'xmlns:a': string;
            };
        }[];
        attributes?: undefined;
    } | {
        name: string;
        attributes: {
            'xmlns:a': string;
            cx?: undefined;
            cy?: undefined;
        };
        elements: {
            name: string;
            attributes: {
                uri: string;
            };
            elements: {
                name: string;
                attributes: {
                    'xmlns:pic': string;
                };
                elements: ({
                    name: string;
                    elements: any[];
                    attributes?: undefined;
                } | {
                    name: string;
                    attributes: {
                        bwMode: string;
                    };
                    elements: ({
                        name: string;
                        attributes: {};
                        elements: ({
                            name: string;
                            attributes: {
                                cx: any;
                                cy: any;
                                x?: undefined;
                                y?: undefined;
                            };
                        } | {
                            name: string;
                            attributes: {
                                x: number;
                                y: number;
                                cx?: undefined;
                                cy?: undefined;
                            };
                        })[];
                    } | {
                        name: string;
                        attributes: {
                            prst: string;
                        };
                        elements: {
                            name: string;
                        }[];
                    } | {
                        name: string;
                        attributes?: undefined;
                        elements?: undefined;
                    })[];
                })[];
            }[];
        }[];
    })[];
};
/**
 * Translates a vectorShape node back to XML.
 * @param {Object} params - Translation parameters
 * @returns {Object} XML node
 */
export declare function translateVectorShape(params: any): {
    name: string;
    elements: any[];
};
/**
 * Translates a shapeGroup node back to XML.
 * @param {Object} params - Translation parameters
 * @returns {Object} XML node
 */
export declare function translateShapeGroup(params: any): {
    name: string;
    elements: any[];
};
//# sourceMappingURL=decode-image-node-helpers.d.ts.map