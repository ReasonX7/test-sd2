/**
 * ExtensionService is the main class to work with extensions.
 */
export declare class ExtensionService {
    #private;
    editor: any;
    schema: import('../../../../node_modules/.pnpm/prosemirror-model@1.25.4/node_modules/prosemirror-model/dist/index.js').Schema<string, string>;
    extensions: any;
    externalExtensions: never[];
    splittableMarks: never[];
    constructor(extensions: any, userExtensions: any, editor: any);
    /**
     * Static method for creating ExtensionService.
     * @param args Arguments for the constructor.
     */
    static create(...args: any[]): ExtensionService;
    /**
     * Get an array of resolved extensions (e.g. sorted by priority).
     * @param extensions Array of extensions.
     * @returns Array of resolved extensions.
     */
    static getResolvedExtensions(extensions: any): any;
    /**
     * Sort extensions by priority.
     * @param extensions Array of extensions.
     * @returns Array of sorted extensions by priority.
     */
    static sortByPriority(extensions: any): any;
    /**
     * Get all attributes defined in the extensions.
     * @returns Array of attributes.
     */
    get attributes(): import('./Attribute').ExtensionAttribute[];
    /**
     * Get all commands defined in the extensions.
     * @returns Object with commands (key - command name, value - function).
     */
    get commands(): {};
    /**
     * Get all helper methods defined in the extensions.
     * Each extension can define its own helper methods.
     * Example: editor.helpers.linkedStyles.getStyles()
     * @returns {Object} Object with helper methods for extensions.
     */
    get helpers(): {};
    /**
     * Get all PM plugins defined in the extensions.
     * And also keyboard shortcuts.
     * @returns Array of PM plugins.
     */
    get plugins(): any[];
    /**
     * Get all node views from the extensions.
     * @returns An object with all node views.
     */
    get nodeViews(): {
        [k: string]: any;
    };
}
//# sourceMappingURL=ExtensionService.d.ts.map