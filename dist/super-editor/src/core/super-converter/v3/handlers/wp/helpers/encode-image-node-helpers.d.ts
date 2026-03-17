/**
 * Encodes image XML into Editor node.
 *
 * Parses WordprocessingML drawing elements (wp:anchor or wp:inline) and converts them
 * into editor-compatible image, vectorShape, or shapeGroup nodes.
 *
 * @param {Object} node - The wp:anchor or wp:inline XML node
 * @param {{ docx: Object, filename?: string }} params - Parameters containing the document context and relationships
 * @param {boolean} isAnchor - Whether the image is anchored (true) or inline (false)
 * @returns {{ type: string, attrs: Object }|null} An editor node (image, vectorShape, shapeGroup, or contentBlock) or null if parsing fails
 */
export declare function handleImageNode(node: any, params: any, isAnchor: any): {
    type: string;
    attrs: {
        width: any;
        height: any;
        rotation: number | undefined;
        flipH: boolean;
        flipV: boolean;
        fillColor: any;
        strokeColor: any;
        strokeWidth: number;
        lineEnds: {
            head: {
                type: any;
                width: any;
                length: any;
            } | undefined;
            tail: {
                type: any;
                width: any;
                length: any;
            } | undefined;
        } | null;
        effectExtent: {
            left: number | undefined;
            top: number | undefined;
            right: number | undefined;
            bottom: number | undefined;
        } | null;
        marginOffset: any;
        anchorData: any;
        wrap: any;
        isAnchor: any;
        textContent: {
            parts: any[];
            horizontalAlign: string;
            verticalAlign: string;
            insets: {
                top: number;
                right: number;
                bottom: number;
                left: number;
            };
            wrap: any;
        } | null;
        textAlign: string;
        textVerticalAlign: string | undefined;
        textInsets: {
            top: number;
            right: number;
            bottom: number;
            left: number;
        } | undefined;
        originalAttributes: any;
    };
} | {
    type: string;
    attrs: {
        drawingContent: {
            name: string;
            elements: any[];
        };
        attributes: {
            'data-shape-type': any;
        };
    };
} | {
    type: string;
    attrs: {
        groupTransform: {};
        shapes: any[];
        size: any;
        padding: any;
        marginOffset: any;
        anchorData: any;
        wrap: any;
        originalAttributes: any;
        hidden?: boolean | undefined;
    };
} | {
    type: string;
    attrs: {
        width: any;
        height: any;
        chartData: any;
        chartRelId: any;
        chartPartPath: any;
        isAnchor: any;
        anchorData: any;
        wrap: any;
        padding: any;
        marginOffset: any;
        originalAttributes: any;
        originalChildren: any[];
        originalChildOrder: any[];
        originalXml: any;
        drawingContent: any;
    };
} | {
    type: string;
    attrs: {
        lum?: {
            contrast?: number | undefined;
            bright?: number | undefined;
        } | undefined;
        grayscale?: boolean | undefined;
        originalDrawingChildren?: any[] | undefined;
        drawingChildOrder?: any[] | undefined;
        rawSrcRect: any;
        originalPadding: {
            distT: any;
            distB: any;
            distL: any;
            distR: any;
        };
        originalAttributes: any;
        rId: any;
        lockAspectRatio: boolean;
        decorative: boolean;
        hyperlink: {
            url: any;
        } | null;
        clipPath?: string | undefined;
        objectFit?: string | undefined;
        wrapTopAndBottom: boolean;
        shouldCover: boolean;
        wrapText?: any;
        wrap: {
            type: any;
            attrs: {};
        } | {
            type: string;
            attrs?: undefined;
        };
        simplePos?: {
            x: any;
            y: any;
        } | undefined;
        inline: boolean;
        padding: {
            top: number | undefined;
            bottom: number | undefined;
            left: number | undefined;
            right: number | undefined;
        };
        marginOffset: {
            horizontal: number | undefined;
            top: number | undefined;
        };
        size: {
            width: number | undefined;
            height: number | undefined;
        };
        anchorData: {
            hRelativeFrom: any;
            vRelativeFrom: any;
            alignH: any;
            alignV: any;
        } | null;
        isAnchor: any;
        transformData: {};
        hidden?: boolean | undefined;
        id: any;
        title: any;
        originalSrc?: string | undefined;
        originalExtension?: string | undefined;
        sdImageId: any;
        relativeHeight: any;
        src: string;
        alt: any;
        extension: string;
    };
} | null;
/**
 * Extracts vector shape data from OOXML drawing elements.
 *
 * Parses shape geometry, transformations, and styling information from WordprocessingML shape elements.
 * This function handles the critical distinction between two different dimension specifications in OOXML:
 *
 * 1. **wp:extent** (anchor extent): The final displayed size of the shape in the document.
 *    This is the authoritative size that Word displays the shape at, accounting for any
 *    resizing or scaling applied by the user.
 *
 * 2. **a:xfrm/a:ext** (intrinsic dimensions): The shape's internal coordinate space dimensions.
 *    These may differ from wp:extent when a shape has been resized non-uniformly.
 *    For example, a picture marker shape may have intrinsic dimensions of 571500x161926 EMU (rectangular)
 *    but be displayed at 150x150 pixels (square) as specified by wp:extent.
 *
 * **Why wp:extent is required:**
 * Using a:xfrm/a:ext for dimensions would cause visual distortion because it doesn't account for
 * how Word actually displays the shape. The wp:extent is the only reliable source for the final
 * display dimensions. When combined with `preserveAspectRatio="none"` in SVG rendering, this
 * allows us to match Word's exact rendering behavior for non-uniformly scaled shapes.
 *
 * @param {Object} options - Configuration object
 * @param {{ nodes: Array<Object> }} options.params - Translator params containing the drawing node context
 * @param {Object} options.node - The anchor/inline node (wp:anchor or wp:inline) containing wp:extent
 * @param {Object} options.graphicData - The a:graphicData node containing wps:wsp shape elements
 * @param {{ width?: number, height?: number }} options.size - Shape size from wp:extent (required, already converted to pixels).
 *                                                              This represents the final displayed dimensions.
 * @param {{ horizontal?: number, left?: number, top?: number }} options.marginOffset - Positioning offsets for anchored shapes (in pixels)
 * @param {{ hRelativeFrom?: string, vRelativeFrom?: string, alignH?: string, alignV?: string }|null} options.anchorData - Anchor positioning data
 * @param {{ type: string, attrs: Object }} options.wrap - Text wrapping configuration
 * @param {boolean} options.isAnchor - Whether the shape is anchored (true) or inline (false)
 *
 * @returns {{ type: 'vectorShape', attrs: Object }|null} A vectorShape node with extracted attributes, or null if parsing fails
 *
 * @example
 * // Extract a vector shape from OOXML
 * const result = getVectorShape({
 *   params: { nodes: [drawingNode] },
 *   node: anchorNode,
 *   graphicData: graphicDataNode,
 *   size: { width: 150, height: 150 }, // From wp:extent, already in pixels
 *   marginOffset: { horizontal: 10, top: 20 },
 *   anchorData: { hRelativeFrom: 'column', vRelativeFrom: 'paragraph' },
 *   wrap: { type: 'Square', attrs: {} },
 *   isAnchor: true
 * });
 * // Returns:
 * // {
 * //   type: 'vectorShape',
 * //   attrs: {
 * //     kind: 'ellipse',
 * //     width: 150,
 * //     height: 150,
 * //     rotation: 0,
 * //     flipH: false,
 * //     flipV: false,
 * //     fillColor: '#70ad47',
 * //     strokeColor: '#000000',
 * //     strokeWidth: 1,
 * //     ...
 * //   }
 * // }
 */
export declare function getVectorShape({ params, node, graphicData, size, marginOffset, anchorData, wrap, isAnchor, customGeometry, }: {
    params: any;
    node: any;
    graphicData: any;
    size: any;
    marginOffset: any;
    anchorData: any;
    wrap: any;
    isAnchor: any;
    customGeometry: any;
}): {
    type: string;
    attrs: {
        width: any;
        height: any;
        rotation: number | undefined;
        flipH: boolean;
        flipV: boolean;
        fillColor: any;
        strokeColor: any;
        strokeWidth: number;
        lineEnds: {
            head: {
                type: any;
                width: any;
                length: any;
            } | undefined;
            tail: {
                type: any;
                width: any;
                length: any;
            } | undefined;
        } | null;
        effectExtent: {
            left: number | undefined;
            top: number | undefined;
            right: number | undefined;
            bottom: number | undefined;
        } | null;
        marginOffset: any;
        anchorData: any;
        wrap: any;
        isAnchor: any;
        textContent: {
            parts: any[];
            horizontalAlign: string;
            verticalAlign: string;
            insets: {
                top: number;
                right: number;
                bottom: number;
                left: number;
            };
            wrap: any;
        } | null;
        textAlign: string;
        textVerticalAlign: string | undefined;
        textInsets: {
            top: number;
            right: number;
            bottom: number;
            left: number;
        } | undefined;
        originalAttributes: any;
    };
} | null;
//# sourceMappingURL=encode-image-node-helpers.d.ts.map