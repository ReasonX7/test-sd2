import { Extension } from '../../core/index';
import { PluginKey } from '../../../../../node_modules/.pnpm/prosemirror-state@1.4.4/node_modules/prosemirror-state/dist/index.js';
export declare const CollaborationPluginKey: PluginKey<any>;
export declare const Collaboration: Extension<{
    ydoc: null;
    field: string;
    fragment: null;
    isReady: boolean;
}, Record<string, never>>;
export declare const createSyncPlugin: (ydoc: any, editor: any) => any[];
/**
 * Seed non-document parts and media into the Yjs maps for a new room.
 *
 * Parts are seeded via `seedPartsFromEditor` (writes to `parts` map with
 * capability marker). Media and bootstrap metadata are written separately.
 */
export declare const initializeMetaMap: (ydoc: any, editor: any) => void;
export declare const generateCollaborationData: (editor: any) => Promise<Uint8Array<ArrayBufferLike>>;
//# sourceMappingURL=collaboration.d.ts.map