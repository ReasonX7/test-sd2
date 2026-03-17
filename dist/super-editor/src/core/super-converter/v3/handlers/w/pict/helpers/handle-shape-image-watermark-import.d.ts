/**
 * Handles VML shape elements with v:imagedata (image watermarks).
 *
 * This handles the common watermark pattern where images are placed in headers using VML:
 * <w:pict>
 *   <v:shape>
 *     <v:imagedata r:id="rId1" />
 *   </v:shape>
 * </w:pict>
 *
 * @param {Object} options
 * @returns {Object|null}
 */
export declare function handleShapeImageWatermarkImport({ params, pict }: {
    params: any;
    pict: any;
}): {
    type: string;
    attrs: any;
} | null;
//# sourceMappingURL=handle-shape-image-watermark-import.d.ts.map