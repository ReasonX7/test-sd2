/**
 * Set line height
 * @category Command
 * @param {number} lineHeight Line height value (e.g., 1.5 for 1.5x line spacing)
 * @example
 * editor.commands.setLineHeight(1.5)
 */
export declare const setLineHeight: (lineHeight: any) => ({ commands }: {
    commands: any;
}) => any;
/**
 * Remove line height
 * @category Command
 * @example
 * editor.commands.unsetLineHeight()
 * @note Reverts to default line spacing
 */
export declare const unsetLineHeight: () => ({ commands }: {
    commands: any;
}) => any;
//# sourceMappingURL=lineHeight.d.ts.map