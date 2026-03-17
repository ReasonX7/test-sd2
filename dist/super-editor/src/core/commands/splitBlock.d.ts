/**
 * Will split the current node into two nodes. If the selection is not
 * splittable, the command will be ignored.
 * @param options.keepMarks Keep marks from prev node.
 *
 * The command is a slightly modified version of the original
 * `splitBlockAs` command to better manage attributes and marks.
 * https://github.com/ProseMirror/prosemirror-commands/blob/master/src/commands.ts#L357
 */
export declare const splitBlock: ({ keepMarks, attrsToRemoveOverride }?: {
    keepMarks?: boolean | undefined;
    attrsToRemoveOverride?: never[] | undefined;
}) => (props: any) => boolean;
//# sourceMappingURL=splitBlock.d.ts.map