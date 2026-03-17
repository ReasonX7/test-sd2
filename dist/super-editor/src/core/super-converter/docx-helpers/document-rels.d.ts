/** @typedef {import('../types').Editor} Editor */
/** @typedef {import('../types').XmlRelationshipElement} XmlRelationshipElement */
/** @typedef {import('../types').RelationshipType} RelationshipType */
/**
 * Get all relationship elements from the document.xml.rels.
 * @param {Editor} editor The editor instance
 * @returns {XmlRelationshipElement[]} An array of relationship elements
 */
export declare const getDocumentRelationshipElements: (editor: any) => any;
/**
 * Get the maximum relationship ID from existing relationships.
 * @param {XmlRelationshipElement[]} relationships The array of relationship elements
 * @returns {number} The maximum relationship ID integer
 */
export declare const getMaxRelationshipIdInt: (relationships: any) => number;
/**
 * Find an existing relationship ID based on the target path.
 * @param {string} target The target path to search for
 * @param {Editor} editor The editor instance
 * @returns {string|null} The relationship ID if found, otherwise null
 */
export declare const findRelationshipIdFromTarget: (target: any, editor: any) => any;
/**
 * Insert a new relationship into the document.xml.rels.
 * This will verify that we do not already have a relationship for the target.
 * If a relationship already exists, it will not create a new one.
 * @param {string} target The target path for the relationship
 * @param {RelationshipType} type The type of the relationship
 * @param {Editor} editor The editor instance
 * @returns {string|null} The new or existing relationship ID or null if it could not be created
 * @throws {Error} When required parameters are missing or invalid
 */
export declare const insertNewRelationship: (target: any, type: any, editor: any) => any;
/**
 * Generate a new relationship ID for the document.
 * This will be in the format rIdX where X is the next available integer.
 * @param {Editor} editor The editor instance
 * @returns {string} The new relationship ID
 */
export declare const getNewRelationshipId: (editor: any) => string;
//# sourceMappingURL=document-rels.d.ts.map