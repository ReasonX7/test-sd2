/**
 * ProseMirror node view that renders paragraphs, including special handling for
 * numbered/bulleted lists so marker/separator elements stay in sync with docx
 * layout expectations.
 */
export declare class ParagraphNodeView {
    #private;
    /**
     * @param {import('prosemirror-model').Node} node Current paragraph node.
     * @param {import('../../core/Editor').Editor} editor Editor instance providing schema/helpers.
     * @param {() => number} getPos Position getter provided by ProseMirror.
     * @param {import('prosemirror-view').Decoration[]} decorations Decorations applied to this node.
     * @param {Record<string, unknown>} extensionAttrs Extra attributes declared by the paragraph extension.
     */
    constructor(node: any, editor: any, getPos: any, decorations: any, extensionAttrs: any);
    /**
     * @param {import('prosemirror-model').Node} node
     * @param {import('prosemirror-view').Decoration[]} decorations
     * @param {import('prosemirror-view').Decoration[]} innerDecorations
     * @param {boolean} [forceUpdate=false]
     * @returns {boolean}
     */
    update(node: any, decorations: any, innerDecorations: any, forceUpdate?: boolean): boolean;
    /**
     * @param {MutationRecord} mutation
     */
    ignoreMutation(mutation: any): boolean;
    destroy(): void;
}
//# sourceMappingURL=ParagraphNodeView.d.ts.map