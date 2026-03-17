/**
 * Comment composable
 *
 * @param {Object} params The initial values of the comment
 * @returns {Object} The comment composable
 */
export default function useComment(params: any): {
    uid: any;
    commentId: any;
    importedId: any;
    parentCommentId: any;
    trackedChangeParentId: any;
    fileId: any;
    fileType: any;
    mentions: never[];
    commentElement: null;
    isFocused: any;
    creatorEmail: any;
    creatorName: any;
    creatorImage: any;
    createdTime: any;
    isInternal: any;
    commentText: any;
    selection: any;
    floatingPosition: any;
    trackedChange: any;
    deletedText: any;
    trackedChangeType: any;
    trackedChangeText: any;
    resolvedTime: any;
    resolvedByEmail: any;
    resolvedByName: any;
    importedAuthor: any;
    docxCommentJSON: any;
    origin: any;
    threadingMethod: any;
    threadingStyleOverride: any;
    threadingParentCommentId: any;
    originalXmlStructure: any;
    setText: ({ text, superdoc, suppressUpdate }: {
        text: any;
        superdoc: any;
        suppressUpdate: any;
    }) => void;
    getValues: () => {
        uid: any;
        commentId: any;
        importedId: any;
        parentCommentId: any;
        trackedChangeParentId: any;
        fileId: any;
        fileType: any;
        mentions: any[];
        createdAtVersionNumber: any;
        creatorEmail: any;
        creatorName: any;
        creatorImage: any;
        createdTime: any;
        importedAuthor: any;
        docxCommentJSON: any;
        isInternal: any;
        commentText: any;
        selection: any;
        trackedChange: any;
        trackedChangeText: any;
        trackedChangeType: any;
        deletedText: any;
        resolvedTime: any;
        resolvedByEmail: any;
        resolvedByName: any;
        origin: any;
        threadingMethod: any;
        threadingStyleOverride: any;
        threadingParentCommentId: any;
        originalXmlStructure: any;
    };
    resolveComment: ({ email, name, superdoc }: {
        email: any;
        name: any;
        superdoc: any;
    }) => void;
    setIsInternal: ({ isInternal: newIsInternal, superdoc }: {
        isInternal: any;
        superdoc: any;
    }) => void;
    setActive: (superdoc: any) => void;
    updatePosition: (coords: any, parentElement: any) => void;
    getCommentUser: () => {
        name: any;
        email: any;
        image?: undefined;
    } | {
        name: any;
        email: any;
        image: any;
    };
};
//# sourceMappingURL=use-comment.d.ts.map