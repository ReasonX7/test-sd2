export declare class FieldAnnotationView {
    #private;
    editor: any;
    node: any;
    decorations: any;
    getPos: any;
    htmlAttributes: any;
    dom: any;
    annotationClass: any;
    annotationContentClass: any;
    borderColor: any;
    constructor(options: any);
    buildView(): void;
    buildTextView(): void;
    buildImageView(): void;
    buildSignatureView(): void;
    buildCheckboxView(): void;
    buildHTMLView(): void;
    buildLinkView(): void;
    attachEventListeners(): void;
    removeEventListeners(): void;
    handleSelectionUpdate({ editor }: {
        editor: any;
    }): void;
    handleAnnotationClick(event: any): void;
    handleAnnotationDoubleClick(event: any): void;
    stopEvent(event: any): boolean;
    update(): boolean;
    ignoreMutation(): boolean;
    destroy(): void;
    updateAttributes(attributes: any): void;
}
//# sourceMappingURL=FieldAnnotationView.d.ts.map