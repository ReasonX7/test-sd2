import { Node } from '../../core/index';
/**
 * Configuration options for LineBreak
 * @typedef {Object} LineBreakOptions
 * @category Options
 */
/**
 * Attributes for line break nodes
 * @typedef {Object} LineBreakAttributes
 * @category Attributes
 * @property {string} [lineBreakType] @internal Type of line break - passthrough in this node
 * @property {string} [clear] @internal Clear attribute - passthrough in this node
 */
/**
 * @module LineBreak
 * @sidebarTitle Line Break
 * @snippetPath /snippets/extensions/line-break.mdx
 */
export declare const LineBreak: Node<Record<string, never>, Record<string, never>, Record<string, unknown>>;
/**
 * Configuration options for HardBreak
 * @typedef {Object} HardBreakOptions
 * @category Options
 * @property {Object} [htmlAttributes] - HTML attributes for the break element
 */
/**
 * Attributes for hard break nodes
 * @typedef {Object} HardBreakAttributes
 * @category Attributes
 * @property {string} [pageBreakSource] @internal Source of the page break
 * @property {string} [pageBreakType] @internal Type of page break
 * @property {string} [lineBreakType] @internal Type of line break - passthrough in this node
 * @property {string} [clear] @internal Clear attribute - passthrough in this node
 */
/**
 * @module HardBreak
 * @sidebarTitle Hard Break
 * @snippetPath /snippets/extensions/hard-break.mdx
 */
export declare const HardBreak: Node<Record<string, never>, Record<string, never>, Record<string, unknown>>;
//# sourceMappingURL=line-break.d.ts.map