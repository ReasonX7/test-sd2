/**
 * Insert w15:paraId into the comments
 *
 * @param {Object} comment The comment to update
 * @returns {Object} The updated comment
 */
export declare const prepareCommentParaIds: (comment: any) => any;
/**
 * Generate the w:comment node for a comment
 * This is stored in comments.xml
 *
 * @param {Object} comment The comment to export
 * @param {string} commentId The index of the comment
 * @returns {Object} The w:comment node for the comment
 */
export declare const getCommentDefinition: (comment: any, commentId: any, allComments: any, editor: any) => {
    type: string;
    name: string;
    attributes: {
        'w:id': string;
        'w:author': any;
        'w:email': any;
        'w:date': string;
        'w:initials': any;
        'w:done': string;
        'w15:paraId': any;
        'custom:internalId': any;
        'custom:trackedChange': any;
        'custom:trackedChangeText': any;
        'custom:trackedChangeType': any;
        'custom:trackedDeletedText': any;
    };
    elements: any;
};
/**
 * Get the initials of a name
 *
 * @param {string} name The name to get the initials of
 * @returns {string | null} The initials of the name
 */
export declare const getInitials: (name: any) => any;
/**
 * Convert a unix date to an ISO string without milliseconds
 *
 * @param {number} unixMillis The date to convert
 * @returns {string} The date as an ISO string without milliseconds
 */
export declare const toIsoNoFractional: (unixMillis: any) => string;
/**
 * Updates or creates the `word/comments.xml` entry in a docx file structure.
 *
 * @param {Object[]} commentDefs - An array of comment definition objects.
 * @param {Object} convertedXml - The entire XML object representing the docx file structure.
 * @returns {Object} - The updated portion of the comments XML structure.
 */
export declare const updateCommentsXml: (commentDefs: never[] | undefined, commentsXml: any) => any;
/**
 * Determine export strategy based on comment origins
 * @param {Object[]} comments The comments list
 * @returns {'word' | 'google-docs' | 'unknown'} The export strategy to use
 */
export declare const determineExportStrategy: (comments: any) => "word" | "google-docs";
/**
 * This function updates the commentsExtended.xml structure with the comments list.
 *
 * @param {Object[]} comments The comments list
 * @param {Object} commentsExtendedXml The commentsExtended.xml structure as JSON
 * @param {import('@superdoc/common').CommentThreadingProfile | 'word' | 'google-docs' | 'unknown'} threadingProfile
 * @returns {Object | null} The updated commentsExtended structure, or null if it shouldn't be generated
 */
export declare const updateCommentsExtendedXml: (comments: never[] | undefined, commentsExtendedXml: any, threadingProfile?: null) => any;
/**
 * Update commentsIds.xml and/or commentsExtensible.xml.
 * Either part may be null — only the provided parts are populated.
 * Both share the same durable IDs when both are present.
 *
 * @param {Object[]} comments The comments list
 * @param {Object | null} commentsIds The commentsIds.xml structure as JSON (null to skip)
 * @param {Object | null} extensible The commentsExtensible.xml structure as JSON (null to skip)
 * @returns {Object} The updated commentsIds and commentsExtensible structures (null for skipped parts)
 */
export declare const updateCommentsIdsAndExtensible: (comments: never[] | undefined, commentsIds: any, extensible: any) => {
    documentIdsUpdated: any;
    extensibleUpdated: any;
};
/**
 * Generate initial comments XML structure with no content
 *
 * @param {Object} convertedXml The converted XML structure of the docx file
 * @returns {Object} The updated XML structure with the comments files
 */
export declare const generateConvertedXmlWithCommentFiles: (convertedXml: any, fileSet?: null) => any;
/**
 * Remove comments files from the converted XML
 *
 * @param {Object} convertedXml The converted XML structure of the docx file
 * @returns {Object} The updated XML structure with the comments files removed
 */
export declare const removeCommentsFilesFromConvertedXml: (convertedXml: any) => any;
/**
 * Generate a relationship for a comments file target
 *
 * @param {String} target The target of the relationship
 * @returns {Object} The generated relationship
 */
export declare const generateRelationship: (target: any) => {
    type?: string | undefined;
    name?: string | undefined;
    attributes?: {
        Id: string;
        Type: string;
        Target: string;
    } | undefined;
};
/**
 * Generate comments files into convertedXml
 *
 * @param {Object} params
 * @param {Object} params.convertedXml Current converted XML map
 * @param {Object[]} params.defs Export-ready `w:comment` definitions
 * @param {Object[]} params.commentsWithParaIds Comments enriched with generated `commentParaId`
 * @param {'clean' | string} params.exportType Export mode
 * @param {import('@superdoc/common').CommentThreadingProfile | null} params.threadingProfile
 * @returns {{ documentXml: Object, relationships: Object[], removedTargets: string[], warnings: string[] }}
 */
export declare const prepareCommentsXmlFilesForExport: ({ convertedXml, defs, commentsWithParaIds, exportType, threadingProfile, }: {
    convertedXml: any;
    defs: any;
    commentsWithParaIds: any;
    exportType: any;
    threadingProfile: any;
}) => {
    documentXml: any;
    relationships: any[];
    removedTargets: string[];
    warnings: any[];
};
//# sourceMappingURL=commentsExporter.d.ts.map