/**
 * Translates an image node with VML watermark attributes back to w:pict XML.
 *
 * @param {Object} params - The parameters for translation.
 * @returns {Object} The XML representation (w:pict).
 */
export declare function translateImageWatermark(params: any): {
    name: string;
    attributes: {
        'w14:anchorId': string;
    };
    elements: {
        name: string;
        attributes: any;
        elements: {
            name: string;
            attributes: any;
        }[];
    }[];
};
//# sourceMappingURL=translate-image-watermark.d.ts.map