/**
 * Debug script for comparing NodeView reference pipeline vs layout-engine adapter.
 *
 * Usage:
 *   node packages/super-editor/src/tests/parity/debug-parity.js <docx-file-path>
 *
 * This script loads a DOCX file and dumps side-by-side comparison of:
 * - Reference snapshot (NodeView logic)
 * - Adapter attributes (layout-engine)
 *
 * Useful for debugging parity issues and understanding differences between pipelines.
 */
/**
 * Main debug function.
 */
declare function debugParity(docxPath: any): Promise<void>;
export { debugParity };
//# sourceMappingURL=debug-parity.d.ts.map