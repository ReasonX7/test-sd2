/**
 * Composable to manage AI layer and AI writer functionality
 *
 * @param {Object} options - Configuration options
 * @param {Object} options.activeEditorRef - Ref to the active editor
 * @returns {Object} - AI state and methods
 */
export declare function useAi({ activeEditorRef }: {
    activeEditorRef: any;
}): {
    showAiLayer: import('vue').Ref<boolean, boolean>;
    showAiWriter: import('vue').Ref<boolean, boolean>;
    aiWriterPosition: {
        top: number;
        left: number;
    };
    aiLayer: import('vue').Ref<null, null>;
    initAiLayer: (value?: boolean) => void;
    showAiWriterAtCursor: () => void;
    handleAiWriterClose: () => void;
    handleAiToolClick: () => void;
};
//# sourceMappingURL=use-ai.d.ts.map