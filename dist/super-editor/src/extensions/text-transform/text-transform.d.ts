import { Extension } from '../../core/index';
/**
 * Configuration options for TextTransform
 * @typedef {Object} TextTransformOptions
 * @category Options
 * @property {string[]} [types=['textStyle']] - Mark types to apply text transform to
 */
/**
 * Attributes for text transform
 * @typedef {Object} TextTransformAttributes
 * @category Attributes
 * @property {string} [textTransform] - Text transform value (uppercase, lowercase, capitalize, none)
 */
/**
 * @module TextTransform
 * @sidebarTitle Text Transform
 * @snippetPath /snippets/extensions/text-transform.mdx
 */
export declare const TextTransform: Extension<{
    types: string[];
}, Record<string, never>>;
//# sourceMappingURL=text-transform.d.ts.map