import { Plugin } from '../../../../../node_modules/.pnpm/prosemirror-state@1.4.4/node_modules/prosemirror-state/dist/index.js';
/**
 * Plugin that removes empty run nodes inside paragraphs after transactions change the document.
 * Aggregates changed ranges from mapped steps to delete empty runs produced by edits or transforms.
 */
export declare const cleanupEmptyRunsPlugin: Plugin<any>;
//# sourceMappingURL=cleanupEmptyRunsPlugin.d.ts.map