import { Plugin } from '../../../../../node_modules/.pnpm/prosemirror-state@1.4.4/node_modules/prosemirror-state/dist/index.js';
import { Slice } from '../../../../../node_modules/.pnpm/prosemirror-model@1.25.4/node_modules/prosemirror-model/dist/index.js';
declare class SearchQuery {
    /**
      Create a query object.
      */
    constructor(config: any);
    /**
      Compare this query to another query.
      */
    eq(other: any): boolean;
    /**
      Find the next occurrence of this query in the given range.
      */
    findNext(state: any, from?: number, to?: any): any;
    /**
      Find the previous occurrence of this query in the given range.
      Note that, if `to` is given, it should be _less_ than `from`.
      */
    findPrev(state: any, from?: any, to?: number): any;
    /**
      @internal
      */
    checkResult(state: any, result: any): any;
    /**
      @internal
      */
    unquote(string: any): any;
    /**
      Get the ranges that should be replaced for this result. This can
      return multiple ranges when `this.replace` contains
      `$1`/`$&`-style placeholders, in which case the preserved
      content is skipped by the replacements.
      
      Ranges are sorted by position, and `from`/`to` positions all
      refer to positions in `state.doc`. When applying these, you'll
      want to either apply them from back to front, or map these
      positions through your transaction's current mapping.
      */
    getReplacements(state: any, result: any): {
        from: any;
        to: any;
        insert: Slice;
    }[];
}
declare function textContent(node: any): any;
/**
 * Represents the state of the search plugin, including the active query,
 * search range, highlight setting, and decoration set for rendering matches.
 */
declare class SearchState {
    /**
     * Create a new SearchState instance.
     *
     * @param {SearchQuery} query - The search query to execute
     * @param {{from: number, to: number}|null} range - Optional range to restrict search to, or null for entire document
     * @param {boolean} highlight - Whether to apply CSS classes for visual highlighting of matches
     * @param {DecorationSet} deco - The decoration set containing match highlights
     */
    constructor(query: any, range: any, highlight: any, deco: any);
}
/**
Returns a plugin that stores a current search query and searched
range, and highlights matches of the query.
*/
declare function search(options?: {}): Plugin<SearchState>;
/**
Get the current active search query and searched range. Will
return `undefined` is the search plugin isn't active.
*/
declare function getSearchState(state: any): any;
/**
Access the decoration set holding the currently highlighted search
matches in the document.
*/
declare function getMatchHighlights(state: any): any;
/**
 * Options for setSearchState function.
 * @typedef {Object} SetSearchStateOptions
 * @property {boolean} [highlight=true] - Whether to apply CSS classes for visual highlighting of search matches.
 *   When true, matches are decorated with 'ProseMirror-search-match' or 'ProseMirror-active-search-match' classes.
 *   When false, matches are tracked in decorations without visual styling classes.
 */
/**
 * Add metadata to a transaction that updates the active search query
 * and searched range, when dispatched.
 *
 * @param {Transaction} tr - The transaction to add metadata to
 * @param {SearchQuery} query - The search query to set
 * @param {{from: number, to: number}|null} [range=null] - Optional range to restrict search, or null for entire document
 * @param {SetSearchStateOptions} [options={}] - Additional options for search behavior
 * @returns {Transaction} The transaction with search metadata added
 * @throws {TypeError} If options is not null/undefined and not an object
 */
declare function setSearchState(tr: any, query: any, range?: null, options?: {}): any;
/**
Find the next instance of the search query after the current
selection and move the selection to it.
*/
declare const findNext: (state: any, dispatch: any) => boolean;
/**
Find the next instance of the search query and move the selection
to it. Don't wrap around at the end of document or search range.
*/
declare const findNextNoWrap: (state: any, dispatch: any) => boolean;
/**
Find the previous instance of the search query and move the
selection to it.
*/
declare const findPrev: (state: any, dispatch: any) => boolean;
/**
Find the previous instance of the search query and move the
selection to it. Don't wrap at the start of the document or search
range.
*/
declare const findPrevNoWrap: (state: any, dispatch: any) => boolean;
/**
Replace the currently selected instance of the search query, and
move to the next one. Or select the next match, if none is already
selected.
*/
declare const replaceNext: (state: any, dispatch: any) => boolean;
/**
Replace the next instance of the search query. Don't wrap around
at the end of the document.
*/
declare const replaceNextNoWrap: (state: any, dispatch: any) => boolean;
/**
Replace the currently selected instance of the search query, if
any, and keep it selected.
*/
declare const replaceCurrent: (state: any, dispatch: any) => boolean;
/**
Replace all instances of the search query.
*/
declare const replaceAll: (state: any, dispatch: any) => boolean;
export { SearchQuery, findNext, findNextNoWrap, findPrev, findPrevNoWrap, getMatchHighlights, getSearchState, replaceAll, replaceCurrent, replaceNext, replaceNextNoWrap, search, setSearchState, };
export declare const __searchTextContent: typeof textContent;
//# sourceMappingURL=prosemirror-search-patched.d.ts.map