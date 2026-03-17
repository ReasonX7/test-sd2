/**
 * Mark insertion.
 * @param {Transaction} options.tr Transaction.
 * @param {number} options.from From position.
 * @param {number} options.to To position.
 * @param {object} options.user User object ({ name, email }).
 * @param {string} options.date Date.
 * @param {string} options.id Optional ID to use (for replace operations where insertion and deletion share the same ID).
 * @returns {Mark} Insertion mark.
 */
export declare const markInsertion: ({ tr, from, to, user, date, id: providedId }: {
    tr: any;
    from: any;
    to: any;
    user: any;
    date: any;
    id: any;
}) => any;
//# sourceMappingURL=markInsertion.d.ts.map