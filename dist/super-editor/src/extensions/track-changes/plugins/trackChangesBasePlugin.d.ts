import { Plugin, PluginKey } from '../../../../../../node_modules/.pnpm/prosemirror-state@1.4.4/node_modules/prosemirror-state/dist/index.js';
import { DecorationSet } from '../../../../../../node_modules/.pnpm/prosemirror-view@1.41.5/node_modules/prosemirror-view/dist/index.js';
export declare const TrackChangesBasePluginKey: PluginKey<any>;
export declare const TrackChangesBasePlugin: () => Plugin<{
    isTrackChangesActive: boolean;
    onlyOriginalShown: boolean;
    onlyModifiedShown: boolean;
    decorations: DecorationSet;
}>;
//# sourceMappingURL=trackChangesBasePlugin.d.ts.map