/**
 * Track changes helper
 * Combines replace transactions which are represented by insertion + deletion
 *
 * @param {Array} changes - Array of tracked changes from the editor
 * @returns {Array} Grouped track changes array with combined replacements
 */
export declare const groupChanges: (changes: any) => {
    [x: number]: any;
    from: any;
    to: any;
}[];
//# sourceMappingURL=group-changes.d.ts.map