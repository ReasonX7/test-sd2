/**
 * Create special debug logger for SuperValidator and validators.
 * @param {boolean} debug
 * @param {string[]} [additionalPrefixes]
 * @returns {import('../types').ValidatorLogger}
 */
export declare function createLogger(debug: any, additionalPrefixes?: never[]): {
    debug: (...args: any[]) => void;
    withPrefix: (prefix: any) => /*elided*/ any;
};
//# sourceMappingURL=logger.d.ts.map