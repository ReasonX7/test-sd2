/**
 * Migration for lists v1 to v2
 * This function checks if the editor has any lists that need to be migrated from v1 to v2.
 * It splits list nodes that have more than one item into single-item lists,
 * @param {Editor} editor - The editor instance containing the lists to be migrated.
 * @return {Object} An object containing the extracted items and replacements made.
 *                  The `extracted` property contains the flattened list items,
 *                  and the `replacements` property contains the positions and nodes replaced.
 *                  If no migration is needed, it returns an empty object.
 */
export declare const migrateListsToV2IfNecessary: (editor: any) => any[];
/**
 * Migrate paragraph fields to lists v2.
 * This function processes all field annotations in the editor state,
 * specifically those with type 'html', and migrates their content to the new lists v2 format.
 * It creates a child editor for each field annotation, processes the HTML content,
 * and updates the input values accordingly.
 * @param {Array} annotationValues - The array of field annotations to migrate.
 * @returns {Promise<Array>} A promise that resolves to an array of updated field annotations
 *                            with their input values migrated to the new lists v2 format.
 */
export declare const migrateParagraphFieldsListsV2: (annotationValues: never[] | undefined, editor: any) => Promise<any[]>;
//# sourceMappingURL=listsv2migration.d.ts.map