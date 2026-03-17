/**
 * Factory that tracks numbering counters, restart settings, and cached paths
 * for list rendering. Each instance is meant to be scoped to a document view.
 *
 * @returns {{
 *   setStartSettings: (numId: string | number, level: number, startValue: number, restartValue?: number) => void,
 *   setCounter: (numId: string | number, level: number, pos: number, value: number) => void,
 *   getCounter: (numId: string | number, level: number, pos: number) => number | null,
 *   calculateCounter: (numId: string | number, level: number, pos: number) => number,
 *   getAncestorsPath: (numId: string | number, level: number, pos: number) => number[],
 *   calculatePath: (numId: string | number, level: number, pos: number) => number[],
 *   getCountersMap: () => Record<string, Record<string, Record<string, number>>>,
 *   _clearCache: () => void,
 *   enableCache: () => void,
 *   disableCache: () => void
 * }}
 */
export declare function createNumberingManager(): {
    /**
     * Persist the base start value and optional restart limit for a given
     * numId/level combination.
     *
     * @param {string | number} numId
     * @param {number} level
     * @param {number} startValue
     * @param {number} [restartValue]
     * @param {boolean} [startOverridden=false]
     */
    setStartSettings(numId: any, level: any, startValue: any, restartValue: any, startOverridden?: boolean): void;
    /**
     * Record the computed counter for a specific node position. When caching is
     * enabled this also tracks the latest position to speed up lookups.
     *
     * @param {string | number} numId
     * @param {number} level
     * @param {number} pos
     * @param {number} value
     */
    setCounter(numId: any, level: any, pos: any, value: any, abstractId: any): void;
    /**
     * Retrieve a previously stored counter for the provided position.
     *
     * @param {string | number} numId
     * @param {number} level
     * @param {number} pos
     * @returns {number | null}
     */
    getCounter(numId: any, level: any, pos: any): any;
    /**
     * Calculate the counter value that should be used for the given position,
     * respecting restart rules, ancestor usage, and cached history.
     *
     * @param {string | number} numId
     * @param {number} level
     * @param {number} pos
     * @returns {number}
     */
    calculateCounter(numId: any, level: any, pos: any, abstractId: any): any;
    /**
     * Resolve the counter values for every ancestor level preceding the given
     * position. All numbering definitions that have the same abstract id
     * are considered. Results are cached when cache mode is active.
     *
     * @param {string | number} numId
     * @param {number} level
     * @param {number} pos
     * @returns {number[]}
     */
    getAncestorsPath(numId: any, level: any, pos: any): any;
    /**
     * Convenience helper that appends the current level counter on top of the
     * ancestor path.
     *
     * @param {string | number} numId
     * @param {number} level
     * @param {number} pos
     * @returns {number[]}
     */
    calculatePath(numId: any, level: any, pos: any): any;
    /**
     * Expose the internal counters map mainly for debugging and tests.
     *
     * @returns {Record<string, Record<string, Record<string, number>>>}
     */
    getCountersMap(): {};
    /**
     * Reset cached counter/path structures. Intended for internal use only.
     */
    _clearCache(): void;
    /**
     * Enable cache-aware logic (used during document scans) and drop stale data.
     */
    enableCache(): void;
    /**
     * Disable cache-aware logic and clear residual cache entries.
     */
    disableCache(): void;
};
//# sourceMappingURL=NumberingManager.d.ts.map