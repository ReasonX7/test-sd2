import { Mapping } from '../../../../../../node_modules/.pnpm/prosemirror-transform@1.11.0/node_modules/prosemirror-transform/dist/index.js';
/**
 * Mark deletion.
 * @param {Transaction} options.tr Transaction.
 * @param {number} options.from From position.
 * @param {number} options.to To position.
 * @param {object} options.user User object ({ name, email }).
 * @param {string} options.date Date.
 * @param {string} options.id Optional ID to use (for replace operations where insertion and deletion share the same ID).
 * @returns {Object} Deletion map and deletionMark
 */
export declare const markDeletion: ({ tr, from, to, user, date, id: providedId }: {
    tr: any;
    from: any;
    to: any;
    user: any;
    date: any;
    id: any;
}) => {
    deletionMark: any;
    deletionMap: Mapping;
    nodes: any[];
};
//# sourceMappingURL=markDeletion.d.ts.map