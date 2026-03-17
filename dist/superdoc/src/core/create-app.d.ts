/**
 * Generate the superdoc vue app
 *
 * @param {Object} [options]
 * @param {boolean} [options.disablePiniaDevtools=false] Disable Pinia devtools registration for this app instance
 * @returns {Object} An object containing the vue app, the pinia reference, and the superdoc store
 */
export declare const createSuperdocVueApp: ({ disablePiniaDevtools }?: {
    disablePiniaDevtools?: boolean | undefined;
}) => {
    app: import('vue').App<Element>;
    pinia: import('pinia').Pinia;
    superdocStore: import('pinia').Store<"superdoc", Pick<{
        commentsStore: import('pinia').Store<"comments", Pick<{
            COMMENT_EVENTS: {
                readonly RESOLVED: "resolved";
                readonly NEW: "new";
                readonly ADD: "add";
                readonly UPDATE: "update";
                readonly DELETED: "deleted";
                readonly PENDING: "pending";
                readonly SELECTED: "selected";
                readonly COMMENTS_LIST: "comments-list";
                readonly CHANGE_ACCEPTED: "change-accepted";
                readonly CHANGE_REJECTED: "change-rejected";
            };
            isDebugging: boolean;
            hasInitializedComments: import('vue').Ref<boolean, boolean>;
            hasSyncedCollaborationComments: import('vue').Ref<boolean, boolean>;
            editingCommentId: import('vue').Ref<null, null>;
            activeComment: import('vue').Ref<null, null>;
            commentDialogs: import('vue').Ref<never[], never[]>;
            overlappingComments: import('vue').Ref<never[], never[]>;
            overlappedIds: Set<never>;
            suppressInternalExternal: import('vue').Ref<boolean, boolean>;
            pendingComment: import('vue').Ref<null, null>;
            currentCommentText: import('vue').Ref<string, string>;
            commentsList: import('vue').Ref<never[], never[]>;
            isCommentsListVisible: import('vue').Ref<boolean, boolean>;
            generalCommentIds: import('vue').Ref<never[], never[]>;
            editorCommentIds: import('vue').Ref<never[], never[]>;
            commentsParentElement: import('vue').Ref<null, null>;
            editorCommentPositions: import('vue').Ref<{}, {}>;
            hasInitializedLocations: import('vue').Ref<boolean, boolean>;
            isCommentHighlighted: import('vue').Ref<boolean, boolean>;
            floatingCommentsOffset: import('vue').Ref<number, number>;
            sortedConversations: import('vue').Ref<never[], never[]>;
            visibleConversations: import('vue').Ref<never[], never[]>;
            skipSelectionUpdate: import('vue').Ref<boolean, boolean>;
            isFloatingCommentsReady: import('vue').Ref<boolean, boolean>;
            getConfig: import('vue').ComputedRef<{
                name: string;
                readOnly: boolean;
                allowResolve: boolean;
                showResolved: boolean;
            }>;
            documentsWithConverations: import('vue').ComputedRef<any>;
            getGroupedComments: import('vue').ComputedRef<{
                parentComments: any[];
                resolvedComments: any[];
            }>;
            getCommentsByPosition: import('vue').ComputedRef<{
                parentComments: any[];
                resolvedComments: any[];
            }>;
            getFloatingComments: import('vue').ComputedRef<any[]>;
            getCommentAliasIds: (commentOrId: any) => (string | null)[];
            getCommentPositionKey: (commentOrId: any) => any;
            getCommentPosition: (commentOrId: any) => any;
            getCommentAnchoredText: (commentOrId: any, options?: {}) => any;
            getCommentAnchorData: (commentOrId: any, options?: {}) => {
                position: any;
                anchoredText: any;
            } | null;
            resolveCommentPositionEntry: (commentOrId: any, preferredId: any) => {
                key: string | null;
                entry: any;
            };
            init: (config?: {}) => void;
            setViewingVisibility: ({ documentMode, commentsVisible, trackChangesVisible }?: {}) => void;
            getComment: (id: any) => null | undefined;
            setActiveComment: (superdoc: any, id: any) => void;
            getCommentLocation: (selection: any, parent: any) => {
                top: any;
                left: any;
            };
            hasOverlapId: (id: any) => any;
            getPendingComment: ({ selection, documentId, parentCommentId, ...options }: {
                [x: string]: any;
                selection: any;
                documentId: any;
                parentCommentId: any;
            }) => any;
            showAddComment: (superdoc: any) => void;
            addComment: ({ superdoc, comment, skipEditorUpdate }: {
                superdoc: any;
                comment: any;
                skipEditorUpdate?: boolean | undefined;
            }) => void;
            cancelComment: (superdoc: any) => void;
            deleteComment: ({ commentId: commentIdToDelete, superdoc }: {
                commentId: any;
                superdoc: any;
            }) => void;
            removePendingComment: (superdoc: any) => void;
            processLoadedDocxComments: ({ superdoc, editor, comments, documentId }: {
                superdoc: any;
                editor: any;
                comments: any;
                documentId: any;
            }) => Promise<void>;
            translateCommentsForExport: () => any[];
            handleEditorLocationsUpdate: (allCommentPositions: any) => void;
            clearEditorCommentPositions: () => void;
            handleTrackedChangeUpdate: ({ superdoc, params }: {
                superdoc: any;
                params: any;
            }) => void;
            syncTrackedChangePositionsWithDocument: ({ documentId, editor }?: {}) => number;
        }, "currentCommentText" | "suppressInternalExternal" | "activeComment" | "floatingCommentsOffset" | "pendingComment" | "isDebugging" | "editingCommentId" | "editorCommentPositions" | "isCommentHighlighted" | "COMMENT_EVENTS" | "hasInitializedComments" | "hasSyncedCollaborationComments" | "commentDialogs" | "overlappingComments" | "overlappedIds" | "commentsList" | "isCommentsListVisible" | "generalCommentIds" | "editorCommentIds" | "commentsParentElement" | "hasInitializedLocations" | "sortedConversations" | "visibleConversations" | "skipSelectionUpdate" | "isFloatingCommentsReady">, Pick<{
            COMMENT_EVENTS: {
                readonly RESOLVED: "resolved";
                readonly NEW: "new";
                readonly ADD: "add";
                readonly UPDATE: "update";
                readonly DELETED: "deleted";
                readonly PENDING: "pending";
                readonly SELECTED: "selected";
                readonly COMMENTS_LIST: "comments-list";
                readonly CHANGE_ACCEPTED: "change-accepted";
                readonly CHANGE_REJECTED: "change-rejected";
            };
            isDebugging: boolean;
            hasInitializedComments: import('vue').Ref<boolean, boolean>;
            hasSyncedCollaborationComments: import('vue').Ref<boolean, boolean>;
            editingCommentId: import('vue').Ref<null, null>;
            activeComment: import('vue').Ref<null, null>;
            commentDialogs: import('vue').Ref<never[], never[]>;
            overlappingComments: import('vue').Ref<never[], never[]>;
            overlappedIds: Set<never>;
            suppressInternalExternal: import('vue').Ref<boolean, boolean>;
            pendingComment: import('vue').Ref<null, null>;
            currentCommentText: import('vue').Ref<string, string>;
            commentsList: import('vue').Ref<never[], never[]>;
            isCommentsListVisible: import('vue').Ref<boolean, boolean>;
            generalCommentIds: import('vue').Ref<never[], never[]>;
            editorCommentIds: import('vue').Ref<never[], never[]>;
            commentsParentElement: import('vue').Ref<null, null>;
            editorCommentPositions: import('vue').Ref<{}, {}>;
            hasInitializedLocations: import('vue').Ref<boolean, boolean>;
            isCommentHighlighted: import('vue').Ref<boolean, boolean>;
            floatingCommentsOffset: import('vue').Ref<number, number>;
            sortedConversations: import('vue').Ref<never[], never[]>;
            visibleConversations: import('vue').Ref<never[], never[]>;
            skipSelectionUpdate: import('vue').Ref<boolean, boolean>;
            isFloatingCommentsReady: import('vue').Ref<boolean, boolean>;
            getConfig: import('vue').ComputedRef<{
                name: string;
                readOnly: boolean;
                allowResolve: boolean;
                showResolved: boolean;
            }>;
            documentsWithConverations: import('vue').ComputedRef<any>;
            getGroupedComments: import('vue').ComputedRef<{
                parentComments: any[];
                resolvedComments: any[];
            }>;
            getCommentsByPosition: import('vue').ComputedRef<{
                parentComments: any[];
                resolvedComments: any[];
            }>;
            getFloatingComments: import('vue').ComputedRef<any[]>;
            getCommentAliasIds: (commentOrId: any) => (string | null)[];
            getCommentPositionKey: (commentOrId: any) => any;
            getCommentPosition: (commentOrId: any) => any;
            getCommentAnchoredText: (commentOrId: any, options?: {}) => any;
            getCommentAnchorData: (commentOrId: any, options?: {}) => {
                position: any;
                anchoredText: any;
            } | null;
            resolveCommentPositionEntry: (commentOrId: any, preferredId: any) => {
                key: string | null;
                entry: any;
            };
            init: (config?: {}) => void;
            setViewingVisibility: ({ documentMode, commentsVisible, trackChangesVisible }?: {}) => void;
            getComment: (id: any) => null | undefined;
            setActiveComment: (superdoc: any, id: any) => void;
            getCommentLocation: (selection: any, parent: any) => {
                top: any;
                left: any;
            };
            hasOverlapId: (id: any) => any;
            getPendingComment: ({ selection, documentId, parentCommentId, ...options }: {
                [x: string]: any;
                selection: any;
                documentId: any;
                parentCommentId: any;
            }) => any;
            showAddComment: (superdoc: any) => void;
            addComment: ({ superdoc, comment, skipEditorUpdate }: {
                superdoc: any;
                comment: any;
                skipEditorUpdate?: boolean | undefined;
            }) => void;
            cancelComment: (superdoc: any) => void;
            deleteComment: ({ commentId: commentIdToDelete, superdoc }: {
                commentId: any;
                superdoc: any;
            }) => void;
            removePendingComment: (superdoc: any) => void;
            processLoadedDocxComments: ({ superdoc, editor, comments, documentId }: {
                superdoc: any;
                editor: any;
                comments: any;
                documentId: any;
            }) => Promise<void>;
            translateCommentsForExport: () => any[];
            handleEditorLocationsUpdate: (allCommentPositions: any) => void;
            clearEditorCommentPositions: () => void;
            handleTrackedChangeUpdate: ({ superdoc, params }: {
                superdoc: any;
                params: any;
            }) => void;
            syncTrackedChangePositionsWithDocument: ({ documentId, editor }?: {}) => number;
        }, "getConfig" | "documentsWithConverations" | "getGroupedComments" | "getCommentsByPosition" | "getFloatingComments">, Pick<{
            COMMENT_EVENTS: {
                readonly RESOLVED: "resolved";
                readonly NEW: "new";
                readonly ADD: "add";
                readonly UPDATE: "update";
                readonly DELETED: "deleted";
                readonly PENDING: "pending";
                readonly SELECTED: "selected";
                readonly COMMENTS_LIST: "comments-list";
                readonly CHANGE_ACCEPTED: "change-accepted";
                readonly CHANGE_REJECTED: "change-rejected";
            };
            isDebugging: boolean;
            hasInitializedComments: import('vue').Ref<boolean, boolean>;
            hasSyncedCollaborationComments: import('vue').Ref<boolean, boolean>;
            editingCommentId: import('vue').Ref<null, null>;
            activeComment: import('vue').Ref<null, null>;
            commentDialogs: import('vue').Ref<never[], never[]>;
            overlappingComments: import('vue').Ref<never[], never[]>;
            overlappedIds: Set<never>;
            suppressInternalExternal: import('vue').Ref<boolean, boolean>;
            pendingComment: import('vue').Ref<null, null>;
            currentCommentText: import('vue').Ref<string, string>;
            commentsList: import('vue').Ref<never[], never[]>;
            isCommentsListVisible: import('vue').Ref<boolean, boolean>;
            generalCommentIds: import('vue').Ref<never[], never[]>;
            editorCommentIds: import('vue').Ref<never[], never[]>;
            commentsParentElement: import('vue').Ref<null, null>;
            editorCommentPositions: import('vue').Ref<{}, {}>;
            hasInitializedLocations: import('vue').Ref<boolean, boolean>;
            isCommentHighlighted: import('vue').Ref<boolean, boolean>;
            floatingCommentsOffset: import('vue').Ref<number, number>;
            sortedConversations: import('vue').Ref<never[], never[]>;
            visibleConversations: import('vue').Ref<never[], never[]>;
            skipSelectionUpdate: import('vue').Ref<boolean, boolean>;
            isFloatingCommentsReady: import('vue').Ref<boolean, boolean>;
            getConfig: import('vue').ComputedRef<{
                name: string;
                readOnly: boolean;
                allowResolve: boolean;
                showResolved: boolean;
            }>;
            documentsWithConverations: import('vue').ComputedRef<any>;
            getGroupedComments: import('vue').ComputedRef<{
                parentComments: any[];
                resolvedComments: any[];
            }>;
            getCommentsByPosition: import('vue').ComputedRef<{
                parentComments: any[];
                resolvedComments: any[];
            }>;
            getFloatingComments: import('vue').ComputedRef<any[]>;
            getCommentAliasIds: (commentOrId: any) => (string | null)[];
            getCommentPositionKey: (commentOrId: any) => any;
            getCommentPosition: (commentOrId: any) => any;
            getCommentAnchoredText: (commentOrId: any, options?: {}) => any;
            getCommentAnchorData: (commentOrId: any, options?: {}) => {
                position: any;
                anchoredText: any;
            } | null;
            resolveCommentPositionEntry: (commentOrId: any, preferredId: any) => {
                key: string | null;
                entry: any;
            };
            init: (config?: {}) => void;
            setViewingVisibility: ({ documentMode, commentsVisible, trackChangesVisible }?: {}) => void;
            getComment: (id: any) => null | undefined;
            setActiveComment: (superdoc: any, id: any) => void;
            getCommentLocation: (selection: any, parent: any) => {
                top: any;
                left: any;
            };
            hasOverlapId: (id: any) => any;
            getPendingComment: ({ selection, documentId, parentCommentId, ...options }: {
                [x: string]: any;
                selection: any;
                documentId: any;
                parentCommentId: any;
            }) => any;
            showAddComment: (superdoc: any) => void;
            addComment: ({ superdoc, comment, skipEditorUpdate }: {
                superdoc: any;
                comment: any;
                skipEditorUpdate?: boolean | undefined;
            }) => void;
            cancelComment: (superdoc: any) => void;
            deleteComment: ({ commentId: commentIdToDelete, superdoc }: {
                commentId: any;
                superdoc: any;
            }) => void;
            removePendingComment: (superdoc: any) => void;
            processLoadedDocxComments: ({ superdoc, editor, comments, documentId }: {
                superdoc: any;
                editor: any;
                comments: any;
                documentId: any;
            }) => Promise<void>;
            translateCommentsForExport: () => any[];
            handleEditorLocationsUpdate: (allCommentPositions: any) => void;
            clearEditorCommentPositions: () => void;
            handleTrackedChangeUpdate: ({ superdoc, params }: {
                superdoc: any;
                params: any;
            }) => void;
            syncTrackedChangePositionsWithDocument: ({ documentId, editor }?: {}) => number;
        }, "addComment" | "setActiveComment" | "init" | "getCommentAliasIds" | "getCommentPositionKey" | "getCommentPosition" | "getCommentAnchoredText" | "getCommentAnchorData" | "resolveCommentPositionEntry" | "setViewingVisibility" | "getComment" | "getCommentLocation" | "hasOverlapId" | "getPendingComment" | "showAddComment" | "cancelComment" | "deleteComment" | "removePendingComment" | "processLoadedDocxComments" | "translateCommentsForExport" | "handleEditorLocationsUpdate" | "clearEditorCommentPositions" | "handleTrackedChangeUpdate" | "syncTrackedChangePositionsWithDocument">>;
        documents: import('vue').Ref<never[], never[]>;
        documentBounds: import('vue').Ref<never[], never[]>;
        pages: {};
        documentUsers: import('vue').Ref<never[], never[]>;
        users: import('vue').Ref<never[], never[]>;
        activeZoom: import('vue').Ref<number, number>;
        documentScroll: {
            scrollTop: number;
            scrollLeft: number;
        };
        isInternal: import('vue').Ref<boolean, boolean>;
        selectionPosition: import('vue').Ref<{
            left: number;
            top: number;
            width: number;
            height: number;
            source: null;
        }, {
            left: number;
            top: number;
            width: number;
            height: number;
            source: null;
        } | {
            left: number;
            top: number;
            width: number;
            height: number;
            source: null;
        }>;
        activeSelection: import('vue').Ref<null, null>;
        isReady: import('vue').Ref<boolean, boolean>;
        user: {
            name: null;
            email: null;
        };
        modules: {};
        areDocumentsReady: import('vue').ComputedRef<boolean>;
        init: (config: any) => Promise<void>;
        setExceptionHandler: (handler: any) => void;
        reset: () => void;
        handlePageReady: (documentId: any, index: any, containerBounds: any) => void;
        getDocument: (documentId: any) => undefined;
        getPageBounds: (documentId: any, page: any) => {
            top: number;
        } | undefined;
    }, "isInternal" | "pages" | "user" | "isReady" | "users" | "commentsStore" | "documents" | "documentBounds" | "documentUsers" | "activeZoom" | "documentScroll" | "selectionPosition" | "activeSelection" | "modules">, Pick<{
        commentsStore: import('pinia').Store<"comments", Pick<{
            COMMENT_EVENTS: {
                readonly RESOLVED: "resolved";
                readonly NEW: "new";
                readonly ADD: "add";
                readonly UPDATE: "update";
                readonly DELETED: "deleted";
                readonly PENDING: "pending";
                readonly SELECTED: "selected";
                readonly COMMENTS_LIST: "comments-list";
                readonly CHANGE_ACCEPTED: "change-accepted";
                readonly CHANGE_REJECTED: "change-rejected";
            };
            isDebugging: boolean;
            hasInitializedComments: import('vue').Ref<boolean, boolean>;
            hasSyncedCollaborationComments: import('vue').Ref<boolean, boolean>;
            editingCommentId: import('vue').Ref<null, null>;
            activeComment: import('vue').Ref<null, null>;
            commentDialogs: import('vue').Ref<never[], never[]>;
            overlappingComments: import('vue').Ref<never[], never[]>;
            overlappedIds: Set<never>;
            suppressInternalExternal: import('vue').Ref<boolean, boolean>;
            pendingComment: import('vue').Ref<null, null>;
            currentCommentText: import('vue').Ref<string, string>;
            commentsList: import('vue').Ref<never[], never[]>;
            isCommentsListVisible: import('vue').Ref<boolean, boolean>;
            generalCommentIds: import('vue').Ref<never[], never[]>;
            editorCommentIds: import('vue').Ref<never[], never[]>;
            commentsParentElement: import('vue').Ref<null, null>;
            editorCommentPositions: import('vue').Ref<{}, {}>;
            hasInitializedLocations: import('vue').Ref<boolean, boolean>;
            isCommentHighlighted: import('vue').Ref<boolean, boolean>;
            floatingCommentsOffset: import('vue').Ref<number, number>;
            sortedConversations: import('vue').Ref<never[], never[]>;
            visibleConversations: import('vue').Ref<never[], never[]>;
            skipSelectionUpdate: import('vue').Ref<boolean, boolean>;
            isFloatingCommentsReady: import('vue').Ref<boolean, boolean>;
            getConfig: import('vue').ComputedRef<{
                name: string;
                readOnly: boolean;
                allowResolve: boolean;
                showResolved: boolean;
            }>;
            documentsWithConverations: import('vue').ComputedRef<any>;
            getGroupedComments: import('vue').ComputedRef<{
                parentComments: any[];
                resolvedComments: any[];
            }>;
            getCommentsByPosition: import('vue').ComputedRef<{
                parentComments: any[];
                resolvedComments: any[];
            }>;
            getFloatingComments: import('vue').ComputedRef<any[]>;
            getCommentAliasIds: (commentOrId: any) => (string | null)[];
            getCommentPositionKey: (commentOrId: any) => any;
            getCommentPosition: (commentOrId: any) => any;
            getCommentAnchoredText: (commentOrId: any, options?: {}) => any;
            getCommentAnchorData: (commentOrId: any, options?: {}) => {
                position: any;
                anchoredText: any;
            } | null;
            resolveCommentPositionEntry: (commentOrId: any, preferredId: any) => {
                key: string | null;
                entry: any;
            };
            init: (config?: {}) => void;
            setViewingVisibility: ({ documentMode, commentsVisible, trackChangesVisible }?: {}) => void;
            getComment: (id: any) => null | undefined;
            setActiveComment: (superdoc: any, id: any) => void;
            getCommentLocation: (selection: any, parent: any) => {
                top: any;
                left: any;
            };
            hasOverlapId: (id: any) => any;
            getPendingComment: ({ selection, documentId, parentCommentId, ...options }: {
                [x: string]: any;
                selection: any;
                documentId: any;
                parentCommentId: any;
            }) => any;
            showAddComment: (superdoc: any) => void;
            addComment: ({ superdoc, comment, skipEditorUpdate }: {
                superdoc: any;
                comment: any;
                skipEditorUpdate?: boolean | undefined;
            }) => void;
            cancelComment: (superdoc: any) => void;
            deleteComment: ({ commentId: commentIdToDelete, superdoc }: {
                commentId: any;
                superdoc: any;
            }) => void;
            removePendingComment: (superdoc: any) => void;
            processLoadedDocxComments: ({ superdoc, editor, comments, documentId }: {
                superdoc: any;
                editor: any;
                comments: any;
                documentId: any;
            }) => Promise<void>;
            translateCommentsForExport: () => any[];
            handleEditorLocationsUpdate: (allCommentPositions: any) => void;
            clearEditorCommentPositions: () => void;
            handleTrackedChangeUpdate: ({ superdoc, params }: {
                superdoc: any;
                params: any;
            }) => void;
            syncTrackedChangePositionsWithDocument: ({ documentId, editor }?: {}) => number;
        }, "currentCommentText" | "suppressInternalExternal" | "activeComment" | "floatingCommentsOffset" | "pendingComment" | "isDebugging" | "editingCommentId" | "editorCommentPositions" | "isCommentHighlighted" | "COMMENT_EVENTS" | "hasInitializedComments" | "hasSyncedCollaborationComments" | "commentDialogs" | "overlappingComments" | "overlappedIds" | "commentsList" | "isCommentsListVisible" | "generalCommentIds" | "editorCommentIds" | "commentsParentElement" | "hasInitializedLocations" | "sortedConversations" | "visibleConversations" | "skipSelectionUpdate" | "isFloatingCommentsReady">, Pick<{
            COMMENT_EVENTS: {
                readonly RESOLVED: "resolved";
                readonly NEW: "new";
                readonly ADD: "add";
                readonly UPDATE: "update";
                readonly DELETED: "deleted";
                readonly PENDING: "pending";
                readonly SELECTED: "selected";
                readonly COMMENTS_LIST: "comments-list";
                readonly CHANGE_ACCEPTED: "change-accepted";
                readonly CHANGE_REJECTED: "change-rejected";
            };
            isDebugging: boolean;
            hasInitializedComments: import('vue').Ref<boolean, boolean>;
            hasSyncedCollaborationComments: import('vue').Ref<boolean, boolean>;
            editingCommentId: import('vue').Ref<null, null>;
            activeComment: import('vue').Ref<null, null>;
            commentDialogs: import('vue').Ref<never[], never[]>;
            overlappingComments: import('vue').Ref<never[], never[]>;
            overlappedIds: Set<never>;
            suppressInternalExternal: import('vue').Ref<boolean, boolean>;
            pendingComment: import('vue').Ref<null, null>;
            currentCommentText: import('vue').Ref<string, string>;
            commentsList: import('vue').Ref<never[], never[]>;
            isCommentsListVisible: import('vue').Ref<boolean, boolean>;
            generalCommentIds: import('vue').Ref<never[], never[]>;
            editorCommentIds: import('vue').Ref<never[], never[]>;
            commentsParentElement: import('vue').Ref<null, null>;
            editorCommentPositions: import('vue').Ref<{}, {}>;
            hasInitializedLocations: import('vue').Ref<boolean, boolean>;
            isCommentHighlighted: import('vue').Ref<boolean, boolean>;
            floatingCommentsOffset: import('vue').Ref<number, number>;
            sortedConversations: import('vue').Ref<never[], never[]>;
            visibleConversations: import('vue').Ref<never[], never[]>;
            skipSelectionUpdate: import('vue').Ref<boolean, boolean>;
            isFloatingCommentsReady: import('vue').Ref<boolean, boolean>;
            getConfig: import('vue').ComputedRef<{
                name: string;
                readOnly: boolean;
                allowResolve: boolean;
                showResolved: boolean;
            }>;
            documentsWithConverations: import('vue').ComputedRef<any>;
            getGroupedComments: import('vue').ComputedRef<{
                parentComments: any[];
                resolvedComments: any[];
            }>;
            getCommentsByPosition: import('vue').ComputedRef<{
                parentComments: any[];
                resolvedComments: any[];
            }>;
            getFloatingComments: import('vue').ComputedRef<any[]>;
            getCommentAliasIds: (commentOrId: any) => (string | null)[];
            getCommentPositionKey: (commentOrId: any) => any;
            getCommentPosition: (commentOrId: any) => any;
            getCommentAnchoredText: (commentOrId: any, options?: {}) => any;
            getCommentAnchorData: (commentOrId: any, options?: {}) => {
                position: any;
                anchoredText: any;
            } | null;
            resolveCommentPositionEntry: (commentOrId: any, preferredId: any) => {
                key: string | null;
                entry: any;
            };
            init: (config?: {}) => void;
            setViewingVisibility: ({ documentMode, commentsVisible, trackChangesVisible }?: {}) => void;
            getComment: (id: any) => null | undefined;
            setActiveComment: (superdoc: any, id: any) => void;
            getCommentLocation: (selection: any, parent: any) => {
                top: any;
                left: any;
            };
            hasOverlapId: (id: any) => any;
            getPendingComment: ({ selection, documentId, parentCommentId, ...options }: {
                [x: string]: any;
                selection: any;
                documentId: any;
                parentCommentId: any;
            }) => any;
            showAddComment: (superdoc: any) => void;
            addComment: ({ superdoc, comment, skipEditorUpdate }: {
                superdoc: any;
                comment: any;
                skipEditorUpdate?: boolean | undefined;
            }) => void;
            cancelComment: (superdoc: any) => void;
            deleteComment: ({ commentId: commentIdToDelete, superdoc }: {
                commentId: any;
                superdoc: any;
            }) => void;
            removePendingComment: (superdoc: any) => void;
            processLoadedDocxComments: ({ superdoc, editor, comments, documentId }: {
                superdoc: any;
                editor: any;
                comments: any;
                documentId: any;
            }) => Promise<void>;
            translateCommentsForExport: () => any[];
            handleEditorLocationsUpdate: (allCommentPositions: any) => void;
            clearEditorCommentPositions: () => void;
            handleTrackedChangeUpdate: ({ superdoc, params }: {
                superdoc: any;
                params: any;
            }) => void;
            syncTrackedChangePositionsWithDocument: ({ documentId, editor }?: {}) => number;
        }, "getConfig" | "documentsWithConverations" | "getGroupedComments" | "getCommentsByPosition" | "getFloatingComments">, Pick<{
            COMMENT_EVENTS: {
                readonly RESOLVED: "resolved";
                readonly NEW: "new";
                readonly ADD: "add";
                readonly UPDATE: "update";
                readonly DELETED: "deleted";
                readonly PENDING: "pending";
                readonly SELECTED: "selected";
                readonly COMMENTS_LIST: "comments-list";
                readonly CHANGE_ACCEPTED: "change-accepted";
                readonly CHANGE_REJECTED: "change-rejected";
            };
            isDebugging: boolean;
            hasInitializedComments: import('vue').Ref<boolean, boolean>;
            hasSyncedCollaborationComments: import('vue').Ref<boolean, boolean>;
            editingCommentId: import('vue').Ref<null, null>;
            activeComment: import('vue').Ref<null, null>;
            commentDialogs: import('vue').Ref<never[], never[]>;
            overlappingComments: import('vue').Ref<never[], never[]>;
            overlappedIds: Set<never>;
            suppressInternalExternal: import('vue').Ref<boolean, boolean>;
            pendingComment: import('vue').Ref<null, null>;
            currentCommentText: import('vue').Ref<string, string>;
            commentsList: import('vue').Ref<never[], never[]>;
            isCommentsListVisible: import('vue').Ref<boolean, boolean>;
            generalCommentIds: import('vue').Ref<never[], never[]>;
            editorCommentIds: import('vue').Ref<never[], never[]>;
            commentsParentElement: import('vue').Ref<null, null>;
            editorCommentPositions: import('vue').Ref<{}, {}>;
            hasInitializedLocations: import('vue').Ref<boolean, boolean>;
            isCommentHighlighted: import('vue').Ref<boolean, boolean>;
            floatingCommentsOffset: import('vue').Ref<number, number>;
            sortedConversations: import('vue').Ref<never[], never[]>;
            visibleConversations: import('vue').Ref<never[], never[]>;
            skipSelectionUpdate: import('vue').Ref<boolean, boolean>;
            isFloatingCommentsReady: import('vue').Ref<boolean, boolean>;
            getConfig: import('vue').ComputedRef<{
                name: string;
                readOnly: boolean;
                allowResolve: boolean;
                showResolved: boolean;
            }>;
            documentsWithConverations: import('vue').ComputedRef<any>;
            getGroupedComments: import('vue').ComputedRef<{
                parentComments: any[];
                resolvedComments: any[];
            }>;
            getCommentsByPosition: import('vue').ComputedRef<{
                parentComments: any[];
                resolvedComments: any[];
            }>;
            getFloatingComments: import('vue').ComputedRef<any[]>;
            getCommentAliasIds: (commentOrId: any) => (string | null)[];
            getCommentPositionKey: (commentOrId: any) => any;
            getCommentPosition: (commentOrId: any) => any;
            getCommentAnchoredText: (commentOrId: any, options?: {}) => any;
            getCommentAnchorData: (commentOrId: any, options?: {}) => {
                position: any;
                anchoredText: any;
            } | null;
            resolveCommentPositionEntry: (commentOrId: any, preferredId: any) => {
                key: string | null;
                entry: any;
            };
            init: (config?: {}) => void;
            setViewingVisibility: ({ documentMode, commentsVisible, trackChangesVisible }?: {}) => void;
            getComment: (id: any) => null | undefined;
            setActiveComment: (superdoc: any, id: any) => void;
            getCommentLocation: (selection: any, parent: any) => {
                top: any;
                left: any;
            };
            hasOverlapId: (id: any) => any;
            getPendingComment: ({ selection, documentId, parentCommentId, ...options }: {
                [x: string]: any;
                selection: any;
                documentId: any;
                parentCommentId: any;
            }) => any;
            showAddComment: (superdoc: any) => void;
            addComment: ({ superdoc, comment, skipEditorUpdate }: {
                superdoc: any;
                comment: any;
                skipEditorUpdate?: boolean | undefined;
            }) => void;
            cancelComment: (superdoc: any) => void;
            deleteComment: ({ commentId: commentIdToDelete, superdoc }: {
                commentId: any;
                superdoc: any;
            }) => void;
            removePendingComment: (superdoc: any) => void;
            processLoadedDocxComments: ({ superdoc, editor, comments, documentId }: {
                superdoc: any;
                editor: any;
                comments: any;
                documentId: any;
            }) => Promise<void>;
            translateCommentsForExport: () => any[];
            handleEditorLocationsUpdate: (allCommentPositions: any) => void;
            clearEditorCommentPositions: () => void;
            handleTrackedChangeUpdate: ({ superdoc, params }: {
                superdoc: any;
                params: any;
            }) => void;
            syncTrackedChangePositionsWithDocument: ({ documentId, editor }?: {}) => number;
        }, "addComment" | "setActiveComment" | "init" | "getCommentAliasIds" | "getCommentPositionKey" | "getCommentPosition" | "getCommentAnchoredText" | "getCommentAnchorData" | "resolveCommentPositionEntry" | "setViewingVisibility" | "getComment" | "getCommentLocation" | "hasOverlapId" | "getPendingComment" | "showAddComment" | "cancelComment" | "deleteComment" | "removePendingComment" | "processLoadedDocxComments" | "translateCommentsForExport" | "handleEditorLocationsUpdate" | "clearEditorCommentPositions" | "handleTrackedChangeUpdate" | "syncTrackedChangePositionsWithDocument">>;
        documents: import('vue').Ref<never[], never[]>;
        documentBounds: import('vue').Ref<never[], never[]>;
        pages: {};
        documentUsers: import('vue').Ref<never[], never[]>;
        users: import('vue').Ref<never[], never[]>;
        activeZoom: import('vue').Ref<number, number>;
        documentScroll: {
            scrollTop: number;
            scrollLeft: number;
        };
        isInternal: import('vue').Ref<boolean, boolean>;
        selectionPosition: import('vue').Ref<{
            left: number;
            top: number;
            width: number;
            height: number;
            source: null;
        }, {
            left: number;
            top: number;
            width: number;
            height: number;
            source: null;
        } | {
            left: number;
            top: number;
            width: number;
            height: number;
            source: null;
        }>;
        activeSelection: import('vue').Ref<null, null>;
        isReady: import('vue').Ref<boolean, boolean>;
        user: {
            name: null;
            email: null;
        };
        modules: {};
        areDocumentsReady: import('vue').ComputedRef<boolean>;
        init: (config: any) => Promise<void>;
        setExceptionHandler: (handler: any) => void;
        reset: () => void;
        handlePageReady: (documentId: any, index: any, containerBounds: any) => void;
        getDocument: (documentId: any) => undefined;
        getPageBounds: (documentId: any, page: any) => {
            top: number;
        } | undefined;
    }, "areDocumentsReady">, Pick<{
        commentsStore: import('pinia').Store<"comments", Pick<{
            COMMENT_EVENTS: {
                readonly RESOLVED: "resolved";
                readonly NEW: "new";
                readonly ADD: "add";
                readonly UPDATE: "update";
                readonly DELETED: "deleted";
                readonly PENDING: "pending";
                readonly SELECTED: "selected";
                readonly COMMENTS_LIST: "comments-list";
                readonly CHANGE_ACCEPTED: "change-accepted";
                readonly CHANGE_REJECTED: "change-rejected";
            };
            isDebugging: boolean;
            hasInitializedComments: import('vue').Ref<boolean, boolean>;
            hasSyncedCollaborationComments: import('vue').Ref<boolean, boolean>;
            editingCommentId: import('vue').Ref<null, null>;
            activeComment: import('vue').Ref<null, null>;
            commentDialogs: import('vue').Ref<never[], never[]>;
            overlappingComments: import('vue').Ref<never[], never[]>;
            overlappedIds: Set<never>;
            suppressInternalExternal: import('vue').Ref<boolean, boolean>;
            pendingComment: import('vue').Ref<null, null>;
            currentCommentText: import('vue').Ref<string, string>;
            commentsList: import('vue').Ref<never[], never[]>;
            isCommentsListVisible: import('vue').Ref<boolean, boolean>;
            generalCommentIds: import('vue').Ref<never[], never[]>;
            editorCommentIds: import('vue').Ref<never[], never[]>;
            commentsParentElement: import('vue').Ref<null, null>;
            editorCommentPositions: import('vue').Ref<{}, {}>;
            hasInitializedLocations: import('vue').Ref<boolean, boolean>;
            isCommentHighlighted: import('vue').Ref<boolean, boolean>;
            floatingCommentsOffset: import('vue').Ref<number, number>;
            sortedConversations: import('vue').Ref<never[], never[]>;
            visibleConversations: import('vue').Ref<never[], never[]>;
            skipSelectionUpdate: import('vue').Ref<boolean, boolean>;
            isFloatingCommentsReady: import('vue').Ref<boolean, boolean>;
            getConfig: import('vue').ComputedRef<{
                name: string;
                readOnly: boolean;
                allowResolve: boolean;
                showResolved: boolean;
            }>;
            documentsWithConverations: import('vue').ComputedRef<any>;
            getGroupedComments: import('vue').ComputedRef<{
                parentComments: any[];
                resolvedComments: any[];
            }>;
            getCommentsByPosition: import('vue').ComputedRef<{
                parentComments: any[];
                resolvedComments: any[];
            }>;
            getFloatingComments: import('vue').ComputedRef<any[]>;
            getCommentAliasIds: (commentOrId: any) => (string | null)[];
            getCommentPositionKey: (commentOrId: any) => any;
            getCommentPosition: (commentOrId: any) => any;
            getCommentAnchoredText: (commentOrId: any, options?: {}) => any;
            getCommentAnchorData: (commentOrId: any, options?: {}) => {
                position: any;
                anchoredText: any;
            } | null;
            resolveCommentPositionEntry: (commentOrId: any, preferredId: any) => {
                key: string | null;
                entry: any;
            };
            init: (config?: {}) => void;
            setViewingVisibility: ({ documentMode, commentsVisible, trackChangesVisible }?: {}) => void;
            getComment: (id: any) => null | undefined;
            setActiveComment: (superdoc: any, id: any) => void;
            getCommentLocation: (selection: any, parent: any) => {
                top: any;
                left: any;
            };
            hasOverlapId: (id: any) => any;
            getPendingComment: ({ selection, documentId, parentCommentId, ...options }: {
                [x: string]: any;
                selection: any;
                documentId: any;
                parentCommentId: any;
            }) => any;
            showAddComment: (superdoc: any) => void;
            addComment: ({ superdoc, comment, skipEditorUpdate }: {
                superdoc: any;
                comment: any;
                skipEditorUpdate?: boolean | undefined;
            }) => void;
            cancelComment: (superdoc: any) => void;
            deleteComment: ({ commentId: commentIdToDelete, superdoc }: {
                commentId: any;
                superdoc: any;
            }) => void;
            removePendingComment: (superdoc: any) => void;
            processLoadedDocxComments: ({ superdoc, editor, comments, documentId }: {
                superdoc: any;
                editor: any;
                comments: any;
                documentId: any;
            }) => Promise<void>;
            translateCommentsForExport: () => any[];
            handleEditorLocationsUpdate: (allCommentPositions: any) => void;
            clearEditorCommentPositions: () => void;
            handleTrackedChangeUpdate: ({ superdoc, params }: {
                superdoc: any;
                params: any;
            }) => void;
            syncTrackedChangePositionsWithDocument: ({ documentId, editor }?: {}) => number;
        }, "currentCommentText" | "suppressInternalExternal" | "activeComment" | "floatingCommentsOffset" | "pendingComment" | "isDebugging" | "editingCommentId" | "editorCommentPositions" | "isCommentHighlighted" | "COMMENT_EVENTS" | "hasInitializedComments" | "hasSyncedCollaborationComments" | "commentDialogs" | "overlappingComments" | "overlappedIds" | "commentsList" | "isCommentsListVisible" | "generalCommentIds" | "editorCommentIds" | "commentsParentElement" | "hasInitializedLocations" | "sortedConversations" | "visibleConversations" | "skipSelectionUpdate" | "isFloatingCommentsReady">, Pick<{
            COMMENT_EVENTS: {
                readonly RESOLVED: "resolved";
                readonly NEW: "new";
                readonly ADD: "add";
                readonly UPDATE: "update";
                readonly DELETED: "deleted";
                readonly PENDING: "pending";
                readonly SELECTED: "selected";
                readonly COMMENTS_LIST: "comments-list";
                readonly CHANGE_ACCEPTED: "change-accepted";
                readonly CHANGE_REJECTED: "change-rejected";
            };
            isDebugging: boolean;
            hasInitializedComments: import('vue').Ref<boolean, boolean>;
            hasSyncedCollaborationComments: import('vue').Ref<boolean, boolean>;
            editingCommentId: import('vue').Ref<null, null>;
            activeComment: import('vue').Ref<null, null>;
            commentDialogs: import('vue').Ref<never[], never[]>;
            overlappingComments: import('vue').Ref<never[], never[]>;
            overlappedIds: Set<never>;
            suppressInternalExternal: import('vue').Ref<boolean, boolean>;
            pendingComment: import('vue').Ref<null, null>;
            currentCommentText: import('vue').Ref<string, string>;
            commentsList: import('vue').Ref<never[], never[]>;
            isCommentsListVisible: import('vue').Ref<boolean, boolean>;
            generalCommentIds: import('vue').Ref<never[], never[]>;
            editorCommentIds: import('vue').Ref<never[], never[]>;
            commentsParentElement: import('vue').Ref<null, null>;
            editorCommentPositions: import('vue').Ref<{}, {}>;
            hasInitializedLocations: import('vue').Ref<boolean, boolean>;
            isCommentHighlighted: import('vue').Ref<boolean, boolean>;
            floatingCommentsOffset: import('vue').Ref<number, number>;
            sortedConversations: import('vue').Ref<never[], never[]>;
            visibleConversations: import('vue').Ref<never[], never[]>;
            skipSelectionUpdate: import('vue').Ref<boolean, boolean>;
            isFloatingCommentsReady: import('vue').Ref<boolean, boolean>;
            getConfig: import('vue').ComputedRef<{
                name: string;
                readOnly: boolean;
                allowResolve: boolean;
                showResolved: boolean;
            }>;
            documentsWithConverations: import('vue').ComputedRef<any>;
            getGroupedComments: import('vue').ComputedRef<{
                parentComments: any[];
                resolvedComments: any[];
            }>;
            getCommentsByPosition: import('vue').ComputedRef<{
                parentComments: any[];
                resolvedComments: any[];
            }>;
            getFloatingComments: import('vue').ComputedRef<any[]>;
            getCommentAliasIds: (commentOrId: any) => (string | null)[];
            getCommentPositionKey: (commentOrId: any) => any;
            getCommentPosition: (commentOrId: any) => any;
            getCommentAnchoredText: (commentOrId: any, options?: {}) => any;
            getCommentAnchorData: (commentOrId: any, options?: {}) => {
                position: any;
                anchoredText: any;
            } | null;
            resolveCommentPositionEntry: (commentOrId: any, preferredId: any) => {
                key: string | null;
                entry: any;
            };
            init: (config?: {}) => void;
            setViewingVisibility: ({ documentMode, commentsVisible, trackChangesVisible }?: {}) => void;
            getComment: (id: any) => null | undefined;
            setActiveComment: (superdoc: any, id: any) => void;
            getCommentLocation: (selection: any, parent: any) => {
                top: any;
                left: any;
            };
            hasOverlapId: (id: any) => any;
            getPendingComment: ({ selection, documentId, parentCommentId, ...options }: {
                [x: string]: any;
                selection: any;
                documentId: any;
                parentCommentId: any;
            }) => any;
            showAddComment: (superdoc: any) => void;
            addComment: ({ superdoc, comment, skipEditorUpdate }: {
                superdoc: any;
                comment: any;
                skipEditorUpdate?: boolean | undefined;
            }) => void;
            cancelComment: (superdoc: any) => void;
            deleteComment: ({ commentId: commentIdToDelete, superdoc }: {
                commentId: any;
                superdoc: any;
            }) => void;
            removePendingComment: (superdoc: any) => void;
            processLoadedDocxComments: ({ superdoc, editor, comments, documentId }: {
                superdoc: any;
                editor: any;
                comments: any;
                documentId: any;
            }) => Promise<void>;
            translateCommentsForExport: () => any[];
            handleEditorLocationsUpdate: (allCommentPositions: any) => void;
            clearEditorCommentPositions: () => void;
            handleTrackedChangeUpdate: ({ superdoc, params }: {
                superdoc: any;
                params: any;
            }) => void;
            syncTrackedChangePositionsWithDocument: ({ documentId, editor }?: {}) => number;
        }, "getConfig" | "documentsWithConverations" | "getGroupedComments" | "getCommentsByPosition" | "getFloatingComments">, Pick<{
            COMMENT_EVENTS: {
                readonly RESOLVED: "resolved";
                readonly NEW: "new";
                readonly ADD: "add";
                readonly UPDATE: "update";
                readonly DELETED: "deleted";
                readonly PENDING: "pending";
                readonly SELECTED: "selected";
                readonly COMMENTS_LIST: "comments-list";
                readonly CHANGE_ACCEPTED: "change-accepted";
                readonly CHANGE_REJECTED: "change-rejected";
            };
            isDebugging: boolean;
            hasInitializedComments: import('vue').Ref<boolean, boolean>;
            hasSyncedCollaborationComments: import('vue').Ref<boolean, boolean>;
            editingCommentId: import('vue').Ref<null, null>;
            activeComment: import('vue').Ref<null, null>;
            commentDialogs: import('vue').Ref<never[], never[]>;
            overlappingComments: import('vue').Ref<never[], never[]>;
            overlappedIds: Set<never>;
            suppressInternalExternal: import('vue').Ref<boolean, boolean>;
            pendingComment: import('vue').Ref<null, null>;
            currentCommentText: import('vue').Ref<string, string>;
            commentsList: import('vue').Ref<never[], never[]>;
            isCommentsListVisible: import('vue').Ref<boolean, boolean>;
            generalCommentIds: import('vue').Ref<never[], never[]>;
            editorCommentIds: import('vue').Ref<never[], never[]>;
            commentsParentElement: import('vue').Ref<null, null>;
            editorCommentPositions: import('vue').Ref<{}, {}>;
            hasInitializedLocations: import('vue').Ref<boolean, boolean>;
            isCommentHighlighted: import('vue').Ref<boolean, boolean>;
            floatingCommentsOffset: import('vue').Ref<number, number>;
            sortedConversations: import('vue').Ref<never[], never[]>;
            visibleConversations: import('vue').Ref<never[], never[]>;
            skipSelectionUpdate: import('vue').Ref<boolean, boolean>;
            isFloatingCommentsReady: import('vue').Ref<boolean, boolean>;
            getConfig: import('vue').ComputedRef<{
                name: string;
                readOnly: boolean;
                allowResolve: boolean;
                showResolved: boolean;
            }>;
            documentsWithConverations: import('vue').ComputedRef<any>;
            getGroupedComments: import('vue').ComputedRef<{
                parentComments: any[];
                resolvedComments: any[];
            }>;
            getCommentsByPosition: import('vue').ComputedRef<{
                parentComments: any[];
                resolvedComments: any[];
            }>;
            getFloatingComments: import('vue').ComputedRef<any[]>;
            getCommentAliasIds: (commentOrId: any) => (string | null)[];
            getCommentPositionKey: (commentOrId: any) => any;
            getCommentPosition: (commentOrId: any) => any;
            getCommentAnchoredText: (commentOrId: any, options?: {}) => any;
            getCommentAnchorData: (commentOrId: any, options?: {}) => {
                position: any;
                anchoredText: any;
            } | null;
            resolveCommentPositionEntry: (commentOrId: any, preferredId: any) => {
                key: string | null;
                entry: any;
            };
            init: (config?: {}) => void;
            setViewingVisibility: ({ documentMode, commentsVisible, trackChangesVisible }?: {}) => void;
            getComment: (id: any) => null | undefined;
            setActiveComment: (superdoc: any, id: any) => void;
            getCommentLocation: (selection: any, parent: any) => {
                top: any;
                left: any;
            };
            hasOverlapId: (id: any) => any;
            getPendingComment: ({ selection, documentId, parentCommentId, ...options }: {
                [x: string]: any;
                selection: any;
                documentId: any;
                parentCommentId: any;
            }) => any;
            showAddComment: (superdoc: any) => void;
            addComment: ({ superdoc, comment, skipEditorUpdate }: {
                superdoc: any;
                comment: any;
                skipEditorUpdate?: boolean | undefined;
            }) => void;
            cancelComment: (superdoc: any) => void;
            deleteComment: ({ commentId: commentIdToDelete, superdoc }: {
                commentId: any;
                superdoc: any;
            }) => void;
            removePendingComment: (superdoc: any) => void;
            processLoadedDocxComments: ({ superdoc, editor, comments, documentId }: {
                superdoc: any;
                editor: any;
                comments: any;
                documentId: any;
            }) => Promise<void>;
            translateCommentsForExport: () => any[];
            handleEditorLocationsUpdate: (allCommentPositions: any) => void;
            clearEditorCommentPositions: () => void;
            handleTrackedChangeUpdate: ({ superdoc, params }: {
                superdoc: any;
                params: any;
            }) => void;
            syncTrackedChangePositionsWithDocument: ({ documentId, editor }?: {}) => number;
        }, "addComment" | "setActiveComment" | "init" | "getCommentAliasIds" | "getCommentPositionKey" | "getCommentPosition" | "getCommentAnchoredText" | "getCommentAnchorData" | "resolveCommentPositionEntry" | "setViewingVisibility" | "getComment" | "getCommentLocation" | "hasOverlapId" | "getPendingComment" | "showAddComment" | "cancelComment" | "deleteComment" | "removePendingComment" | "processLoadedDocxComments" | "translateCommentsForExport" | "handleEditorLocationsUpdate" | "clearEditorCommentPositions" | "handleTrackedChangeUpdate" | "syncTrackedChangePositionsWithDocument">>;
        documents: import('vue').Ref<never[], never[]>;
        documentBounds: import('vue').Ref<never[], never[]>;
        pages: {};
        documentUsers: import('vue').Ref<never[], never[]>;
        users: import('vue').Ref<never[], never[]>;
        activeZoom: import('vue').Ref<number, number>;
        documentScroll: {
            scrollTop: number;
            scrollLeft: number;
        };
        isInternal: import('vue').Ref<boolean, boolean>;
        selectionPosition: import('vue').Ref<{
            left: number;
            top: number;
            width: number;
            height: number;
            source: null;
        }, {
            left: number;
            top: number;
            width: number;
            height: number;
            source: null;
        } | {
            left: number;
            top: number;
            width: number;
            height: number;
            source: null;
        }>;
        activeSelection: import('vue').Ref<null, null>;
        isReady: import('vue').Ref<boolean, boolean>;
        user: {
            name: null;
            email: null;
        };
        modules: {};
        areDocumentsReady: import('vue').ComputedRef<boolean>;
        init: (config: any) => Promise<void>;
        setExceptionHandler: (handler: any) => void;
        reset: () => void;
        handlePageReady: (documentId: any, index: any, containerBounds: any) => void;
        getDocument: (documentId: any) => undefined;
        getPageBounds: (documentId: any, page: any) => {
            top: number;
        } | undefined;
    }, "reset" | "init" | "setExceptionHandler" | "handlePageReady" | "getDocument" | "getPageBounds">>;
    commentsStore: import('pinia').Store<"comments", Pick<{
        COMMENT_EVENTS: {
            readonly RESOLVED: "resolved";
            readonly NEW: "new";
            readonly ADD: "add";
            readonly UPDATE: "update";
            readonly DELETED: "deleted";
            readonly PENDING: "pending";
            readonly SELECTED: "selected";
            readonly COMMENTS_LIST: "comments-list";
            readonly CHANGE_ACCEPTED: "change-accepted";
            readonly CHANGE_REJECTED: "change-rejected";
        };
        isDebugging: boolean;
        hasInitializedComments: import('vue').Ref<boolean, boolean>;
        hasSyncedCollaborationComments: import('vue').Ref<boolean, boolean>;
        editingCommentId: import('vue').Ref<null, null>;
        activeComment: import('vue').Ref<null, null>;
        commentDialogs: import('vue').Ref<never[], never[]>;
        overlappingComments: import('vue').Ref<never[], never[]>;
        overlappedIds: Set<never>;
        suppressInternalExternal: import('vue').Ref<boolean, boolean>;
        pendingComment: import('vue').Ref<null, null>;
        currentCommentText: import('vue').Ref<string, string>;
        commentsList: import('vue').Ref<never[], never[]>;
        isCommentsListVisible: import('vue').Ref<boolean, boolean>;
        generalCommentIds: import('vue').Ref<never[], never[]>;
        editorCommentIds: import('vue').Ref<never[], never[]>;
        commentsParentElement: import('vue').Ref<null, null>;
        editorCommentPositions: import('vue').Ref<{}, {}>;
        hasInitializedLocations: import('vue').Ref<boolean, boolean>;
        isCommentHighlighted: import('vue').Ref<boolean, boolean>;
        floatingCommentsOffset: import('vue').Ref<number, number>;
        sortedConversations: import('vue').Ref<never[], never[]>;
        visibleConversations: import('vue').Ref<never[], never[]>;
        skipSelectionUpdate: import('vue').Ref<boolean, boolean>;
        isFloatingCommentsReady: import('vue').Ref<boolean, boolean>;
        getConfig: import('vue').ComputedRef<{
            name: string;
            readOnly: boolean;
            allowResolve: boolean;
            showResolved: boolean;
        }>;
        documentsWithConverations: import('vue').ComputedRef<any>;
        getGroupedComments: import('vue').ComputedRef<{
            parentComments: any[];
            resolvedComments: any[];
        }>;
        getCommentsByPosition: import('vue').ComputedRef<{
            parentComments: any[];
            resolvedComments: any[];
        }>;
        getFloatingComments: import('vue').ComputedRef<any[]>;
        getCommentAliasIds: (commentOrId: any) => (string | null)[];
        getCommentPositionKey: (commentOrId: any) => any;
        getCommentPosition: (commentOrId: any) => any;
        getCommentAnchoredText: (commentOrId: any, options?: {}) => any;
        getCommentAnchorData: (commentOrId: any, options?: {}) => {
            position: any;
            anchoredText: any;
        } | null;
        resolveCommentPositionEntry: (commentOrId: any, preferredId: any) => {
            key: string | null;
            entry: any;
        };
        init: (config?: {}) => void;
        setViewingVisibility: ({ documentMode, commentsVisible, trackChangesVisible }?: {}) => void;
        getComment: (id: any) => null | undefined;
        setActiveComment: (superdoc: any, id: any) => void;
        getCommentLocation: (selection: any, parent: any) => {
            top: any;
            left: any;
        };
        hasOverlapId: (id: any) => any;
        getPendingComment: ({ selection, documentId, parentCommentId, ...options }: {
            [x: string]: any;
            selection: any;
            documentId: any;
            parentCommentId: any;
        }) => any;
        showAddComment: (superdoc: any) => void;
        addComment: ({ superdoc, comment, skipEditorUpdate }: {
            superdoc: any;
            comment: any;
            skipEditorUpdate?: boolean | undefined;
        }) => void;
        cancelComment: (superdoc: any) => void;
        deleteComment: ({ commentId: commentIdToDelete, superdoc }: {
            commentId: any;
            superdoc: any;
        }) => void;
        removePendingComment: (superdoc: any) => void;
        processLoadedDocxComments: ({ superdoc, editor, comments, documentId }: {
            superdoc: any;
            editor: any;
            comments: any;
            documentId: any;
        }) => Promise<void>;
        translateCommentsForExport: () => any[];
        handleEditorLocationsUpdate: (allCommentPositions: any) => void;
        clearEditorCommentPositions: () => void;
        handleTrackedChangeUpdate: ({ superdoc, params }: {
            superdoc: any;
            params: any;
        }) => void;
        syncTrackedChangePositionsWithDocument: ({ documentId, editor }?: {}) => number;
    }, "currentCommentText" | "suppressInternalExternal" | "activeComment" | "floatingCommentsOffset" | "pendingComment" | "isDebugging" | "editingCommentId" | "editorCommentPositions" | "isCommentHighlighted" | "COMMENT_EVENTS" | "hasInitializedComments" | "hasSyncedCollaborationComments" | "commentDialogs" | "overlappingComments" | "overlappedIds" | "commentsList" | "isCommentsListVisible" | "generalCommentIds" | "editorCommentIds" | "commentsParentElement" | "hasInitializedLocations" | "sortedConversations" | "visibleConversations" | "skipSelectionUpdate" | "isFloatingCommentsReady">, Pick<{
        COMMENT_EVENTS: {
            readonly RESOLVED: "resolved";
            readonly NEW: "new";
            readonly ADD: "add";
            readonly UPDATE: "update";
            readonly DELETED: "deleted";
            readonly PENDING: "pending";
            readonly SELECTED: "selected";
            readonly COMMENTS_LIST: "comments-list";
            readonly CHANGE_ACCEPTED: "change-accepted";
            readonly CHANGE_REJECTED: "change-rejected";
        };
        isDebugging: boolean;
        hasInitializedComments: import('vue').Ref<boolean, boolean>;
        hasSyncedCollaborationComments: import('vue').Ref<boolean, boolean>;
        editingCommentId: import('vue').Ref<null, null>;
        activeComment: import('vue').Ref<null, null>;
        commentDialogs: import('vue').Ref<never[], never[]>;
        overlappingComments: import('vue').Ref<never[], never[]>;
        overlappedIds: Set<never>;
        suppressInternalExternal: import('vue').Ref<boolean, boolean>;
        pendingComment: import('vue').Ref<null, null>;
        currentCommentText: import('vue').Ref<string, string>;
        commentsList: import('vue').Ref<never[], never[]>;
        isCommentsListVisible: import('vue').Ref<boolean, boolean>;
        generalCommentIds: import('vue').Ref<never[], never[]>;
        editorCommentIds: import('vue').Ref<never[], never[]>;
        commentsParentElement: import('vue').Ref<null, null>;
        editorCommentPositions: import('vue').Ref<{}, {}>;
        hasInitializedLocations: import('vue').Ref<boolean, boolean>;
        isCommentHighlighted: import('vue').Ref<boolean, boolean>;
        floatingCommentsOffset: import('vue').Ref<number, number>;
        sortedConversations: import('vue').Ref<never[], never[]>;
        visibleConversations: import('vue').Ref<never[], never[]>;
        skipSelectionUpdate: import('vue').Ref<boolean, boolean>;
        isFloatingCommentsReady: import('vue').Ref<boolean, boolean>;
        getConfig: import('vue').ComputedRef<{
            name: string;
            readOnly: boolean;
            allowResolve: boolean;
            showResolved: boolean;
        }>;
        documentsWithConverations: import('vue').ComputedRef<any>;
        getGroupedComments: import('vue').ComputedRef<{
            parentComments: any[];
            resolvedComments: any[];
        }>;
        getCommentsByPosition: import('vue').ComputedRef<{
            parentComments: any[];
            resolvedComments: any[];
        }>;
        getFloatingComments: import('vue').ComputedRef<any[]>;
        getCommentAliasIds: (commentOrId: any) => (string | null)[];
        getCommentPositionKey: (commentOrId: any) => any;
        getCommentPosition: (commentOrId: any) => any;
        getCommentAnchoredText: (commentOrId: any, options?: {}) => any;
        getCommentAnchorData: (commentOrId: any, options?: {}) => {
            position: any;
            anchoredText: any;
        } | null;
        resolveCommentPositionEntry: (commentOrId: any, preferredId: any) => {
            key: string | null;
            entry: any;
        };
        init: (config?: {}) => void;
        setViewingVisibility: ({ documentMode, commentsVisible, trackChangesVisible }?: {}) => void;
        getComment: (id: any) => null | undefined;
        setActiveComment: (superdoc: any, id: any) => void;
        getCommentLocation: (selection: any, parent: any) => {
            top: any;
            left: any;
        };
        hasOverlapId: (id: any) => any;
        getPendingComment: ({ selection, documentId, parentCommentId, ...options }: {
            [x: string]: any;
            selection: any;
            documentId: any;
            parentCommentId: any;
        }) => any;
        showAddComment: (superdoc: any) => void;
        addComment: ({ superdoc, comment, skipEditorUpdate }: {
            superdoc: any;
            comment: any;
            skipEditorUpdate?: boolean | undefined;
        }) => void;
        cancelComment: (superdoc: any) => void;
        deleteComment: ({ commentId: commentIdToDelete, superdoc }: {
            commentId: any;
            superdoc: any;
        }) => void;
        removePendingComment: (superdoc: any) => void;
        processLoadedDocxComments: ({ superdoc, editor, comments, documentId }: {
            superdoc: any;
            editor: any;
            comments: any;
            documentId: any;
        }) => Promise<void>;
        translateCommentsForExport: () => any[];
        handleEditorLocationsUpdate: (allCommentPositions: any) => void;
        clearEditorCommentPositions: () => void;
        handleTrackedChangeUpdate: ({ superdoc, params }: {
            superdoc: any;
            params: any;
        }) => void;
        syncTrackedChangePositionsWithDocument: ({ documentId, editor }?: {}) => number;
    }, "getConfig" | "documentsWithConverations" | "getGroupedComments" | "getCommentsByPosition" | "getFloatingComments">, Pick<{
        COMMENT_EVENTS: {
            readonly RESOLVED: "resolved";
            readonly NEW: "new";
            readonly ADD: "add";
            readonly UPDATE: "update";
            readonly DELETED: "deleted";
            readonly PENDING: "pending";
            readonly SELECTED: "selected";
            readonly COMMENTS_LIST: "comments-list";
            readonly CHANGE_ACCEPTED: "change-accepted";
            readonly CHANGE_REJECTED: "change-rejected";
        };
        isDebugging: boolean;
        hasInitializedComments: import('vue').Ref<boolean, boolean>;
        hasSyncedCollaborationComments: import('vue').Ref<boolean, boolean>;
        editingCommentId: import('vue').Ref<null, null>;
        activeComment: import('vue').Ref<null, null>;
        commentDialogs: import('vue').Ref<never[], never[]>;
        overlappingComments: import('vue').Ref<never[], never[]>;
        overlappedIds: Set<never>;
        suppressInternalExternal: import('vue').Ref<boolean, boolean>;
        pendingComment: import('vue').Ref<null, null>;
        currentCommentText: import('vue').Ref<string, string>;
        commentsList: import('vue').Ref<never[], never[]>;
        isCommentsListVisible: import('vue').Ref<boolean, boolean>;
        generalCommentIds: import('vue').Ref<never[], never[]>;
        editorCommentIds: import('vue').Ref<never[], never[]>;
        commentsParentElement: import('vue').Ref<null, null>;
        editorCommentPositions: import('vue').Ref<{}, {}>;
        hasInitializedLocations: import('vue').Ref<boolean, boolean>;
        isCommentHighlighted: import('vue').Ref<boolean, boolean>;
        floatingCommentsOffset: import('vue').Ref<number, number>;
        sortedConversations: import('vue').Ref<never[], never[]>;
        visibleConversations: import('vue').Ref<never[], never[]>;
        skipSelectionUpdate: import('vue').Ref<boolean, boolean>;
        isFloatingCommentsReady: import('vue').Ref<boolean, boolean>;
        getConfig: import('vue').ComputedRef<{
            name: string;
            readOnly: boolean;
            allowResolve: boolean;
            showResolved: boolean;
        }>;
        documentsWithConverations: import('vue').ComputedRef<any>;
        getGroupedComments: import('vue').ComputedRef<{
            parentComments: any[];
            resolvedComments: any[];
        }>;
        getCommentsByPosition: import('vue').ComputedRef<{
            parentComments: any[];
            resolvedComments: any[];
        }>;
        getFloatingComments: import('vue').ComputedRef<any[]>;
        getCommentAliasIds: (commentOrId: any) => (string | null)[];
        getCommentPositionKey: (commentOrId: any) => any;
        getCommentPosition: (commentOrId: any) => any;
        getCommentAnchoredText: (commentOrId: any, options?: {}) => any;
        getCommentAnchorData: (commentOrId: any, options?: {}) => {
            position: any;
            anchoredText: any;
        } | null;
        resolveCommentPositionEntry: (commentOrId: any, preferredId: any) => {
            key: string | null;
            entry: any;
        };
        init: (config?: {}) => void;
        setViewingVisibility: ({ documentMode, commentsVisible, trackChangesVisible }?: {}) => void;
        getComment: (id: any) => null | undefined;
        setActiveComment: (superdoc: any, id: any) => void;
        getCommentLocation: (selection: any, parent: any) => {
            top: any;
            left: any;
        };
        hasOverlapId: (id: any) => any;
        getPendingComment: ({ selection, documentId, parentCommentId, ...options }: {
            [x: string]: any;
            selection: any;
            documentId: any;
            parentCommentId: any;
        }) => any;
        showAddComment: (superdoc: any) => void;
        addComment: ({ superdoc, comment, skipEditorUpdate }: {
            superdoc: any;
            comment: any;
            skipEditorUpdate?: boolean | undefined;
        }) => void;
        cancelComment: (superdoc: any) => void;
        deleteComment: ({ commentId: commentIdToDelete, superdoc }: {
            commentId: any;
            superdoc: any;
        }) => void;
        removePendingComment: (superdoc: any) => void;
        processLoadedDocxComments: ({ superdoc, editor, comments, documentId }: {
            superdoc: any;
            editor: any;
            comments: any;
            documentId: any;
        }) => Promise<void>;
        translateCommentsForExport: () => any[];
        handleEditorLocationsUpdate: (allCommentPositions: any) => void;
        clearEditorCommentPositions: () => void;
        handleTrackedChangeUpdate: ({ superdoc, params }: {
            superdoc: any;
            params: any;
        }) => void;
        syncTrackedChangePositionsWithDocument: ({ documentId, editor }?: {}) => number;
    }, "addComment" | "setActiveComment" | "init" | "getCommentAliasIds" | "getCommentPositionKey" | "getCommentPosition" | "getCommentAnchoredText" | "getCommentAnchorData" | "resolveCommentPositionEntry" | "setViewingVisibility" | "getComment" | "getCommentLocation" | "hasOverlapId" | "getPendingComment" | "showAddComment" | "cancelComment" | "deleteComment" | "removePendingComment" | "processLoadedDocxComments" | "translateCommentsForExport" | "handleEditorLocationsUpdate" | "clearEditorCommentPositions" | "handleTrackedChangeUpdate" | "syncTrackedChangePositionsWithDocument">>;
    highContrastModeStore: {
        isHighContrastMode: import('vue').Ref<boolean, boolean>;
        setHighContrastMode: (value: any) => void;
    };
};
//# sourceMappingURL=create-app.d.ts.map