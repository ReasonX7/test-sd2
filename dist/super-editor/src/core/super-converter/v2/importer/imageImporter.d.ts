/**
 * @type {import("docxImporter").NodeHandler}
 */
export declare const handleDrawingNode: (params: any) => {
    nodes: any[];
    consumed: number;
};
/**
 * Temporary helper kept for compatibility with legacy tests and call sites.
 * Delegates to the shared v3 image handler so transformed attributes stay in sync.
 *
 * @param {Object} node wp:inline or wp:anchor node
 * @param {string|null} filename current document part filename
 * @param {Object} params remaining importer params
 * @returns {Object|null}
 */
export declare const handleImageImport: (node: any, filename: any, params?: {}) => {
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
 * @type {import("docxImporter").NodeHandlerEntry}
 */
export declare const drawingNodeHandlerEntity: {
    handlerName: string;
    handler: (params: any) => {
        nodes: any[];
        consumed: number;
    };
};
//# sourceMappingURL=imageImporter.d.ts.map