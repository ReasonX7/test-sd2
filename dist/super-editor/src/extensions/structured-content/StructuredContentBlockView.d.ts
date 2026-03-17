import { StructuredContentViewBase } from './StructuredContentViewBase';
export declare class StructuredContentBlockView extends StructuredContentViewBase {
    constructor(props: any);
    mount(): void;
    get contentDOM(): any;
    createElement(): {
        element: HTMLDivElement;
        contentElement: HTMLDivElement;
    };
    buildView(): void;
    updateView(): void;
    update(node: any, decorations: any, innerDecorations: any): boolean;
}
//# sourceMappingURL=StructuredContentBlockView.d.ts.map