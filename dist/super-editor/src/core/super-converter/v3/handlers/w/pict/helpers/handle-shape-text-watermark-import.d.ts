/**
 * Handles VML shape elements with v:textpath (text watermarks).
 *
 * This handles the common text watermark pattern where text is placed diagonally
 * across the page in headers using VML:
 * <w:pict>
 *   <v:shape type="#_x0000_t136">
 *     <v:path textpathok="t"/>
 *     <v:textpath on="t" fitshape="t" string="DRAFT MARK"/>
 *     <v:fill opacity="0.5"/>
 *   </v:shape>
 * </w:pict>
 *
 * Converts text watermarks to SVG images so they can be rendered using the
 * existing Image extension, which handles positioning correctly in headers.
 *
 * @param {Object} options
 * @returns {Object|null}
 */
export declare function handleShapeTextWatermarkImport({ pict }: {
    pict: any;
}): {
    type: string;
    attrs: {
        src: string;
        alt: any;
        title: any;
        extension: string;
        vmlWatermark: boolean;
        vmlTextWatermark: boolean;
        vmlStyle: any;
        vmlAttributes: any;
        vmlTextpathAttributes: any;
        vmlPathAttributes: any;
        vmlFillAttributes: any;
        vmlStrokeAttributes: any;
        vmlWrapAttributes: any;
        isAnchor: boolean;
        inline: boolean;
        wrap: {
            type: any;
            attrs: {
                behindDoc: boolean;
            };
        };
        anchorData: {
            hRelativeFrom: any;
            vRelativeFrom: any;
            alignH: any;
            alignV: any;
        };
        size: {
            width: number;
            height: number;
        };
        marginOffset: {
            horizontal: number;
            top: number;
        };
        textWatermarkData: {
            text: any;
            rotation: any;
            textStyle: {
                fontFamily: string;
                fontSize: any;
                textAnchor: any;
            };
            fill: {
                color: string;
                color2: string;
                opacity: any;
                type: any;
            };
            stroke: {
                enabled: boolean;
                color: any;
                joinstyle: any;
                endcap: any;
            };
            textpath: {
                on: boolean;
                fitshape: boolean;
                trim: boolean;
                textpathok: boolean;
            };
        };
    };
} | null;
//# sourceMappingURL=handle-shape-text-watermark-import.d.ts.map