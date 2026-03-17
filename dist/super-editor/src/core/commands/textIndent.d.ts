/**
 * Increase text indentation
 * @category Command
 * @returns {Function} Command function
 * @example
 * increaseTextIndent()
 * @note Increments by the default value (36 points by default)
 * @note Creates initial indent if none exists
 */
export declare const increaseTextIndent: () => ({ state, dispatch }: {
    state: any;
    dispatch: any;
}) => boolean;
/**
 * Decrease text indentation
 * @category Command
 * @returns {Function} Command function
 * @example
 * decreaseTextIndent()
 * @note Decrements by the default value (36 points by default)
 * @note Removes indentation completely if it reaches 0 or below
 */
export declare const decreaseTextIndent: () => ({ state, dispatch }: {
    state: any;
    dispatch: any;
}) => boolean;
/**
 * Set text indentation
 * @category Command
 * @param {number} points - Indentation value in points
 * @returns {Function} Command function
 * @example
 * // Set to 72 points (1 inch)
 * setTextIndentation(72)
 * @note Accepts indentation value in points
 */
export declare const setTextIndentation: (points: any) => ({ state, dispatch }: {
    state: any;
    dispatch: any;
}) => boolean;
/**
 * Remove text indentation
 * @category Command
 * @returns {Function} Command function
 * @example
 * unsetTextIndent()
 * @note Removes inline indentation from the selected nodes
 */
export declare const unsetTextIndentation: () => ({ state, dispatch }: {
    state: any;
    dispatch: any;
}) => boolean;
//# sourceMappingURL=textIndent.d.ts.map