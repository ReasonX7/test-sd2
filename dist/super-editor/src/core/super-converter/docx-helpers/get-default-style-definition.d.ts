/**
 * Gets the default style definition.
 * @param {string} defaultStyleId - The default style ID.
 * @param {Object} docx - The DOCX document.
 * @returns {Object} The default style definition.
 */
export declare const getDefaultStyleDefinition: (defaultStyleId: any, docx: any) => {
    lineSpaceBefore: null;
    lineSpaceAfter: null;
} | {
    attrs: {
        name: any;
        qFormat: boolean;
        keepNext: boolean;
        keepLines: boolean;
        outlineLevel: number | null;
        pageBreakBefore: boolean;
        pageBreakAfter: boolean;
        basedOn: any;
    };
    styles: {
        spacing: {
            lineSpaceAfter: number | undefined;
            lineSpaceBefore: number | undefined;
            line: number | undefined;
        };
        textAlign: any;
        indent: {
            leftIndent: number | undefined;
            rightIndent: number | undefined;
            firstLine: number | undefined;
        };
        tabStops: any;
    };
};
//# sourceMappingURL=get-default-style-definition.d.ts.map