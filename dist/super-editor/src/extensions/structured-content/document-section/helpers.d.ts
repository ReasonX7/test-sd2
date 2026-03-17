/**
 * Get all sections in the editor document.
 * This function traverses the document and collects all nodes of the specified section type.
 * @param {Editor} editor - The editor instance to search within.
 * @returns {Array} An array of objects containing the node and its position in the document
 */
export declare const getAllSections: (editor: any) => any[];
/**
 * Export all sections to HTML format.
 * This function retrieves all sections in the editor and converts them to HTML.
 * @param {Editor} editor - The editor instance containing the sections.
 * @returns {Array} An array of objects containing section details and their HTML representation.
 */
export declare const exportSectionsToHTML: (editor: any) => any[];
/**
 * Get HTML representation of a ProseMirror node.
 * @param {Node} node - The ProseMirror node to convert.
 * @param {Editor} editor - The editor instance used for serialization.
 * @returns {String} The HTML representation of the node's content.
 */
export declare const getHTMLFromNode: (node: any, editor: any) => string;
/**
 * Export all sections to JSON format.
 * This function retrieves all sections in the editor and converts them to JSON.
 * @param {Editor} editor - The editor instance containing the sections.
 * @returns {Array} An array of objects containing section details and their JSON representation.
 */
export declare const exportSectionsToJSON: (editor: any) => any[];
/**
 * Get a linked section editor by its ID.
 * This function creates a child editor for a specific section, allowing for editing of that section's content.
 * @param {String} id - The ID of the section to link to.
 * @param {Object} options - Options for the child editor.
 * @param {Editor} editor - The parent editor instance.
 * @returns {Editor|null} The child editor instance for the linked section, or null if the section is not found.
 */
export declare const getLinkedSectionEditor: (id: any, options: any, editor: any) => any;
/**
 * SectionHelpers provides utility functions for working with sections in the editor.
 * It includes methods to retrieve all sections and manage section-related data.
 */
export declare const SectionHelpers: {
    getAllSections: (editor: any) => any[];
    exportSectionsToHTML: (editor: any) => any[];
    exportSectionsToJSON: (editor: any) => any[];
    getLinkedSectionEditor: (id: any, options: any, editor: any) => any;
};
//# sourceMappingURL=helpers.d.ts.map