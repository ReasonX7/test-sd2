/**
 * Runs commands and stops at the first one that returns true.
 * @param commands Commands to run.
 *
 * Example:
 * editor.commands.first(({ commands }) => [
 *  () => commands.deleteSelection(),
 *  () => commands.joinBackward(),
 *  () => commands.selectNodeBackward(),
 * ]);
 */
export declare const first: (commands: any) => (props: any) => boolean;
//# sourceMappingURL=first.d.ts.map