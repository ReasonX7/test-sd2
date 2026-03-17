export declare const getTypeName: (markLike: any) => any;
/**
 * Check if a tracked format change is effectively a no-op.
 * Compares before and after snapshots after normalizing identity attribute values.
 * A no-op means the format change has no net visual effect.
 */
export declare const isTrackFormatNoOp: (before: any, after: any) => any;
export declare const attrsExactlyMatch: (left?: {}, right?: {}) => any;
export declare const markSnapshotMatchesStepMark: (snapshot: any, stepMark: any, exact?: boolean) => any;
export declare const hasMatchingMark: (marks: any, stepMark: any) => any;
export declare const upsertMarkSnapshotByType: (snapshots: any, incoming: any) => any[];
export declare const findMarkInRangeBySnapshot: ({ doc, from, to, snapshot }: {
    doc: any;
    from: any;
    to: any;
    snapshot: any;
}) => null;
//# sourceMappingURL=markSnapshotHelpers.d.ts.map