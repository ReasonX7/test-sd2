import { Schema as PmSchema } from '../../../../node_modules/.pnpm/prosemirror-model@1.25.4/node_modules/prosemirror-model/dist/index.js';
/**
 * Schema class is used to create and work with schema.
 */
export declare class Schema {
    #private;
    /**
     * Creates PM schema by resolved extensions.
     * @param extensions List of extensions.
     * @param editor Editor instance.
     * @returns PM schema
     */
    static createSchemaByExtensions(extensions: any, editor: any): PmSchema<string, string>;
}
//# sourceMappingURL=Schema.d.ts.map