/**
 * Extracts the largest numeric suffix from the provided relationship IDs.
 *
 * @param {import('../types').XmlRelationshipElement[]} relationships
 * @returns {number} Highest numeric relationship identifier that already exists.
 */
export declare const getLargestRelationshipId: (relationships?: never[]) => number;
/**
 * Merge new relationship elements with the existing relationship list.
 * Ensures IDs stay unique and avoids duplicating existing relationships.
 *
 * @param {import('../types').XmlRelationshipElement[]} existingRelationships
 * @param {import('../types').XmlRelationshipElement[]} newRelationships
 * @returns {import('../types').XmlRelationshipElement[]} merged relationships array
 */
export declare const mergeRelationshipElements: (existingRelationships?: never[], newRelationships?: never[]) => any[];
//# sourceMappingURL=relationship-helpers.d.ts.map