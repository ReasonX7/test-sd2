import { MutationOptions, InsertInput, TextMutationReceipt, SDMutationReceipt, WriteRequest, StyleApplyInput, PlanReceipt, ReplaceInput } from '@superdoc/document-api';
import { Editor } from '../../core/Editor';
export declare const STUB_WHERE: {
    by: "select";
    select: {
        type: "text";
        pattern: string;
        mode: "exact";
    };
    require: "exactlyOne";
};
/**
 * Execute a domain command through the plan engine. Builds a single-step
 * CompiledPlan with a `domain.command` executor that delegates to the
 * provided handler closure.
 *
 * This is the bridge for all domain wrappers (create, lists, comments,
 * trackChanges) to route their mutations through executeCompiledPlan.
 */
export declare function executeDomainCommand(editor: Editor, handler: () => boolean, options?: {
    expectedRevision?: string;
    changeMode?: 'direct' | 'tracked';
}): PlanReceipt;
export declare function writeWrapper(editor: Editor, request: WriteRequest, options?: MutationOptions): TextMutationReceipt;
export declare function styleApplyWrapper(editor: Editor, input: StyleApplyInput, options?: MutationOptions): TextMutationReceipt;
/**
 * Insert structured content (markdown or html) at a target position.
 *
 * Routes through `executeDomainCommand` to enforce the revision guard.
 * Conversion (markdown → AST → PM, or html → insertContentAt) happens
 * inside the handler, so list-definition side effects only occur after the
 * revision check passes. HTML content is passed directly to
 * `editor.commands.insertContentAt` to avoid prosemirror-model dual-copy
 * issues when the Editor is loaded from a bundled dist.
 *
 * Tracked mode is explicitly rejected for structured content in this implementation.
 */
export declare function insertStructuredWrapper(editor: Editor, input: InsertInput, options?: MutationOptions): SDMutationReceipt;
/**
 * Entry point for structural replace operations.
 *
 * Detects structural (SDFragment) input and delegates to the structural
 * replace engine. Non-structural input is rejected (legacy replace uses writeWrapper).
 */
export declare function replaceStructuredWrapper(editor: Editor, input: ReplaceInput, options?: MutationOptions): SDMutationReceipt;
//# sourceMappingURL=plan-wrappers.d.ts.map