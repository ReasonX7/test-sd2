export declare const checkAndProcessImage: ({ getMaxContentSize, file }: {
    getMaxContentSize: any;
    file: any;
}) => Promise<{
    file: any;
    size: {
        width: any;
        height: any;
    };
}>;
export declare function replaceSelectionWithImagePlaceholder({ editorOptions, view, id }: {
    editorOptions: any;
    view: any;
    id: any;
}): void;
export declare const generateUniqueDocPrId: (editor: any) => string;
export declare function uploadAndInsertImage({ editor, view, file, size, id }: {
    editor: any;
    view: any;
    file: any;
    size: any;
    id: any;
}): Promise<void>;
export declare function addImageRelationship({ editor, path }: {
    editor: any;
    path: any;
}): string | null;
//# sourceMappingURL=startImageUpload.d.ts.map