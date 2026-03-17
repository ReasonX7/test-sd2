import { Plugin, PluginKey } from '../../../../node_modules/.pnpm/prosemirror-state@1.4.4/node_modules/prosemirror-state/dist/index.js';
import { DecorationSet } from '../../../../node_modules/.pnpm/prosemirror-view@1.41.5/node_modules/prosemirror-view/dist/index.js';
import { Editor } from './Editor';
export type TrackedRangeSpec = {
    id: string;
    type: string;
    metadata?: Record<string, unknown>;
    kind?: 'range' | 'point';
    inclusiveStart?: boolean;
    inclusiveEnd?: boolean;
};
export type ResolvedRange = {
    id: string;
    from: number;
    to: number;
    spec: TrackedRangeSpec;
};
type TrackablePosition = {
    blockId: string;
    offset: number;
};
type TrackableInlineAnchor = {
    start: TrackablePosition;
    end: TrackablePosition;
};
type TrackableNodeAddress = {
    kind: 'inline';
    anchor: TrackableInlineAnchor;
} | {
    kind: 'block';
    nodeId: string;
    nodeType?: string;
};
type TrackableFindNodeItem = {
    address?: TrackableNodeAddress;
};
type TrackNodeInput = TrackableNodeAddress | TrackableFindNodeItem;
type ScrollBlock = 'start' | 'center' | 'end' | 'nearest';
export type PositionTrackerState = {
    decorations: DecorationSet;
    generation: number;
};
export declare const positionTrackerKey: PluginKey<PositionTrackerState>;
export declare function createPositionTrackerPlugin(): Plugin<PositionTrackerState>;
export declare class PositionTracker {
    #private;
    constructor(editor: Editor);
    track(from: number, to: number, spec: Omit<TrackedRangeSpec, 'id'>): string;
    trackMany(ranges: Array<{
        from: number;
        to: number;
        spec: Omit<TrackedRangeSpec, 'id'>;
    }>): string[];
    trackNode(input: TrackNodeInput, spec?: Omit<TrackedRangeSpec, 'id' | 'kind'>): string | null;
    trackNodes(inputs: TrackNodeInput[], spec?: Omit<TrackedRangeSpec, 'id' | 'kind'>): Array<string | null>;
    untrack(id: string): void;
    untrackMany(ids: string[]): void;
    untrackByType(type: string): void;
    resolve(id: string): ResolvedRange | null;
    resolveMany(ids: string[]): Map<string, ResolvedRange | null>;
    findByType(type: string): ResolvedRange[];
    goToTracked(id: string, options?: {
        block?: ScrollBlock;
    }): boolean;
    get generation(): number;
}
export {};
//# sourceMappingURL=PositionTracker.d.ts.map