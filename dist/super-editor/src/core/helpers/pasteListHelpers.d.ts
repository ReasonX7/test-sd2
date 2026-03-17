export declare const extractListLevelStyles: (cssText: any, listId: any, level: any, numId: any) => {} | null;
export declare const extractParagraphStyles: (cssText: any, selector: any) => {} | null;
export declare function resolveStyles(extractedStyles: any, inlineStyles: any): any;
export declare const numDefMap: Map<string, string>;
export declare const numDefByTypeMap: Map<string, string>;
declare function getStartNumber(lvlText: any): number | null;
export declare const startHelperMap: Map<string, typeof getStartNumber>;
export declare const googleNumDefMap: Map<string, string>;
export declare const getLvlTextForGoogleList: (fmt: any, level: any, editor: any) => any;
export {};
//# sourceMappingURL=pasteListHelpers.d.ts.map