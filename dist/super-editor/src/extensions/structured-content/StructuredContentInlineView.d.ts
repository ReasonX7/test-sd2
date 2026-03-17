import { StructuredContentViewBase } from './StructuredContentViewBase';
export declare class StructuredContentInlineView extends StructuredContentViewBase {
    constructor(props: any);
    mount(): void;
    get contentDOM(): any;
    createElement(): {
        element: HTMLSpanElement;
        contentElement: HTMLSpanElement;
    };
    buildView(): void;
    updateView(): void;
    update(node: any, decorations: any, innerDecorations: any): boolean;
}
//# sourceMappingURL=StructuredContentInlineView.d.ts.map