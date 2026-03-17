import { EventEmitter } from 'eventemitter3';
/** @typedef {import('./types').User} User */
/** @typedef {import('./types').Document} Document */
/** @typedef {import('./types').Modules} Modules */
/** @typedef {import('./types').Editor} Editor */
/** @typedef {import('./types').DocumentMode} DocumentMode */
/** @typedef {import('./types').Config} Config */
/** @typedef {import('./types').ExportParams} ExportParams */
/**
 * SuperDoc class
 * Expects a config object
 *
 * @class
 * @extends EventEmitter
 */
export declare class SuperDoc extends EventEmitter {
    #private;
    /** @type {Array<string>} */
    static allowedTypes: ("text/html" | "application/vnd.openxmlformats-officedocument.wordprocessingml.document" | "application/pdf")[];
    /** @type {string} */
    version: any;
    /** @type {User[]} */
    users: any;
    /** @type {import('yjs').Doc | undefined} */
    ydoc: any;
    /** @type {import('@hocuspocus/provider').HocuspocusProvider | undefined} */
    provider: any;
    /** @type {Whiteboard | null} */
    whiteboard: any;
    /** @type {Config} */
    config: {
        superdocId: null;
        selector: string;
        documentMode: string;
        role: string;
        document: {};
        documents: never[];
        format: null;
        editorExtensions: never[];
        colors: never[];
        user: {
            name: null;
            email: null;
        };
        users: never[];
        modules: {};
        permissionResolver: null;
        licenseKey: undefined;
        telemetry: {
            enabled: boolean;
        };
        title: string;
        conversations: never[];
        isInternal: boolean;
        comments: {
            visible: boolean;
        };
        trackChanges: {
            visible: boolean;
        };
        toolbar: null;
        toolbarGroups: string[];
        toolbarIcons: {};
        toolbarTexts: {};
        uiDisplayFallbackFont: string;
        isDev: boolean;
        disablePiniaDevtools: boolean;
        onEditorBeforeCreate: () => null;
        onEditorCreate: () => null;
        onEditorDestroy: () => null;
        onContentError: () => null;
        onReady: () => null;
        onCommentsUpdate: () => null;
        onAwarenessUpdate: () => null;
        onLocked: () => null;
        onPdfDocumentReady: () => null;
        onSidebarToggle: () => null;
        onCollaborationReady: () => null;
        onEditorUpdate: () => null;
        onCommentsListChange: () => null;
        onException: () => null;
        onListDefinitionsChange: () => null;
        onPaginationUpdate: () => null;
        onTransaction: () => null;
        onFontsResolved: null;
        onTrackedChangeBubbleAccept: null;
        onTrackedChangeBubbleReject: null;
        handleImageUpload: null;
        disableContextMenu: boolean;
        viewOptions: {
            layout: string;
        };
        useLayoutEngine: boolean;
    };
    /**
     * @param {Config} config
     */
    constructor(config: any);
    /**
     * Get the number of editors that are required for this superdoc
     * @returns {number} The number of required editors
     */
    get requiredNumberOfEditors(): any;
    get state(): {
        documents: any;
        users: any;
    };
    /**
     * Get the SuperDoc container element
     * @returns {HTMLElement | null}
     */
    get element(): Element | null;
    /**
     * Add a user to the shared users list
     * @param {Object} user The user to add
     * @returns {void}
     */
    addSharedUser(user: any): void;
    /**
     * Remove a user from the shared users list
     * @param {String} email The email of the user to remove
     * @returns {void}
     */
    removeSharedUser(email: any): void;
    /**
     * Triggered when there is an error in the content
     * @param {Object} param0
     * @param {Error} param0.error The error that occurred
     * @param {Editor} param0.editor The editor that caused the error
     */
    onContentError({ error, editor }: {
        error: any;
        editor: any;
    }): void;
    /**
     * Triggered when the PDF document is ready
     * @returns {void}
     */
    broadcastPdfDocumentReady(): void;
    /**
     * Triggered when the superdoc is ready
     * @returns {void}
     */
    broadcastReady(): void;
    /**
     * Triggered before an editor is created
     * @param {Editor} editor The editor that is about to be created
     * @returns {void}
     */
    broadcastEditorBeforeCreate(editor: any): void;
    /**
     * Triggered when an editor is created
     * @param {Editor} editor The editor that was created
     * @returns {void}
     */
    broadcastEditorCreate(editor: any): void;
    /**
     * Triggered when an editor is destroyed
     * @returns {void}
     */
    broadcastEditorDestroy(): void;
    /**
     * Triggered when the comments sidebar is toggled
     * @param {boolean} isOpened
     */
    broadcastSidebarToggle(isOpened: any): void;
    /**
     * Set the active editor
     * @param {Editor} editor The editor to set as active
     * @returns {void}
     */
    setActiveEditor(editor: any): void;
    /**
     * Toggle the ruler visibility for SuperEditors
     *
     * @returns {void}
     */
    toggleRuler(): void;
    /**
     * Determine whether the current configuration allows a given permission.
     * Used by downstream consumers (toolbar, context menu, commands) to keep
     * tracked-change affordances consistent with customer overrides.
     *
     * @param {Object} params
     * @param {string} params.permission Permission key to evaluate
     * @param {string} [params.role=this.config.role] Role to evaluate against
     * @param {boolean} [params.isInternal=this.config.isInternal] Internal/external flag
     * @param {Object|null} [params.comment] Comment object (if already resolved)
     * @param {Object|null} [params.trackedChange] Tracked change metadata (id, attrs, etc.)
     * @returns {boolean}
     */
    canPerformPermission({ permission, role, isInternal, comment, trackedChange, }?: {
        role?: string | undefined;
        isInternal?: boolean | undefined;
        comment?: null | undefined;
        trackedChange?: null | undefined;
    }): any;
    /**
     * Add a comments list to the superdoc
     * Requires the comments module to be enabled
     * @param {Element} element The DOM element to render the comments list in
     * @returns {void}
     */
    addCommentsList(element: any): void;
    /**
     * Remove the comments list from the superdoc
     * @returns {void}
     */
    removeCommentsList(): void;
    /**
     * Toggle the custom context menu globally.
     * Updates both flow editors and PresentationEditor instances so downstream listeners can short-circuit early.
     * @param {boolean} disabled
     */
    setDisableContextMenu(disabled?: boolean): void;
    /**
     * Triggered when a toolbar command is executed
     * @param {Object} param0
     * @param {Object} param0.item The toolbar item that was clicked
     * @param {string} param0.argument The argument passed to the command
     */
    onToolbarCommand({ item, argument }: {
        item: any;
        argument: any;
    }): void;
    /**
     * Set the document mode.
     * @param {DocumentMode} type
     * @returns {void}
     */
    setDocumentMode(type: any): void;
    /**
     * Force PresentationEditor instances to render a specific tracked-changes mode
     * or disable tracked-change metadata entirely.
     *
     * @param {{ mode?: 'review' | 'original' | 'final' | 'off', enabled?: boolean }} [preferences]
     */
    setTrackedChangesPreferences(preferences: any): void;
    /**
     * Search for text or regex in the active editor
     * @param {string | RegExp} text The text or regex to search for
     * @returns {Object[]} The search results
     */
    search(text: any): any;
    /**
     * Go to the next search result
     * @param {Object} match The match object
     * @returns {void}
     */
    goToSearchResult(match: any): any;
    /**
     * Get the current zoom level as a percentage (e.g., 100 for 100%)
     * @returns {number} The current zoom level as a percentage
     * @example
     * const zoom = superdoc.getZoom(); // Returns 100, 150, 200, etc.
     */
    getZoom(): any;
    /**
     * Set the zoom level for all documents.
     * Updates the centralized activeZoom state, which propagates to all
     * presentation editors, PDF viewers, and whiteboard layers via the Vue watcher.
     * @param {number} percent - The zoom level as a percentage (e.g., 100, 150, 200)
     * @example
     * superdoc.setZoom(150); // Set zoom to 150%
     * superdoc.setZoom(50);  // Set zoom to 50%
     */
    setZoom(percent: any): void;
    /**
     * Set the document to locked or unlocked
     * @param {boolean} lock
     */
    setLocked(lock?: boolean): void;
    /**
     * Get the HTML content of all editors
     * @returns {Array<string>} The HTML content of all editors
     */
    getHTML(options?: {}): any[];
    /**
     * Lock the current superdoc
     * @param {Boolean} isLocked
     * @param {User} lockedBy The user who locked the superdoc
     */
    lockSuperdoc(isLocked: boolean | undefined, lockedBy: any): void;
    /**
     * Export the superdoc to a file
     * @param {ExportParams} params - Export configuration
     * @returns {Promise<void | Blob>}
     */
    export({ exportType, commentsType, exportedName, additionalFiles, additionalFileNames, isFinalDoc, triggerDownload, fieldsHighlightColor, }?: {
        exportType?: string[] | undefined;
        commentsType?: string | undefined;
        additionalFiles?: never[] | undefined;
        additionalFileNames?: never[] | undefined;
        isFinalDoc?: boolean | undefined;
        triggerDownload?: boolean | undefined;
        fieldsHighlightColor?: null | undefined;
    }): Promise<Blob>;
    /**
     * Export editors to DOCX format.
     * @param {{ commentsType?: string, isFinalDoc?: boolean, fieldsHighlightColor?: string }} [options]
     * @returns {Promise<Array<Blob>>}
     */
    exportEditorsToDOCX({ commentsType, isFinalDoc, fieldsHighlightColor }?: {}): Promise<any>;
    /**
     * Save the superdoc if in collaboration mode
     * @returns {Promise<void[]>} Resolves when all documents have saved
     */
    save(): Promise<unknown[]>;
    /**
     * Destroy the superdoc instance
     * @returns {void}
     */
    destroy(): void;
    /**
     * Focus the active editor or the first editor in the superdoc
     * @returns {void}
     */
    focus(): void;
    /**
     * Set the high contrast mode
     * @param {boolean} isHighContrast
     * @returns {void}
     */
    setHighContrastMode(isHighContrast: any): void;
}
//# sourceMappingURL=SuperDoc.d.ts.map