/**
 * Shared helpers for adapter parity tests.
 * Centralizes common builder functions so tests stay focused on assertions.
 */
export declare const buildStyleContextFromEditor: (editor: any) => {
    styles: {};
    defaults: {
        defaultTabIntervalTwips: number;
        decimalSeparator: string;
    };
};
/**
 * Build ConverterContext from editor instance for paragraph hydration.
 */
export declare const buildConverterContextFromEditor: (editor: any) => {
    docx: any;
    numbering: any;
    translatedNumbering: any;
    translatedLinkedStyles: any;
};
/**
 * Build ListCounterContext for tracking list numbering state.
 */
export declare const createListCounterContext: () => {
    getListCounter: (numId: any, level: any) => any;
    incrementListCounter: (numId: any, level: any) => any;
    resetListCounter: (numId: any, level: any) => void;
};
//# sourceMappingURL=adapterTestHelpers.d.ts.map