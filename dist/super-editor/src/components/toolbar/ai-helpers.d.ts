/**
 * AI Helpers - Utilities for interacting with Harbour API for document insights
 * Based on documentation at: https://harbour-enterprises.github.io/Harbour-API-Docs/#insights
 *
 * Configuration options:
 * ```
 * const config = {
 *   // ... other config options
 *   modules: {
 *     ai: {
 *       apiKey: 'your-harbour-api-key',
 *       endpoint: 'https://your-custom-endpoint.com/insights'
 *     }
 *   }
 * };
 * ```
 */
/**
 * Generate text based on a prompt with streaming
 * @param {string} prompt - User prompt
 * @param {Object} options - Additional options
 * @param {string} options.context - System prompt to guide generation
 * @param {string} options.documentXml - Document XML for context
 * @param {string} options.url - URL of a document to analyze
 * @param {Object} options.config - API configuration
 * @param {function} onChunk - Callback for each text chunk
 * @returns {Promise<string>} - The complete generated text
 */
export declare function writeStreaming(prompt: any, options: {} | undefined, onChunk: any, onDone: any): Promise<string>;
/**
 * Generate text based on a prompt (non-streaming)
 * @param {string} prompt - User prompt
 * @param {Object} options - Additional options
 * @param {string} options.context - System prompt to guide generation
 * @param {string} options.documentXml - Document XML for context
 * @param {string} options.url - URL of a document to analyze
 * @param {Object} options.config - API configuration
 * @returns {Promise<string>} - The generated text
 */
export declare function write(prompt: any, options?: {}): Promise<any>;
/**
 * Rewrite text based on a prompt with streaming
 * @param {string} text - Text to rewrite
 * @param {string} prompt - User instructions for rewriting
 * @param {Object} options - Additional options
 * @param {string} options.documentXml - Document XML for context
 * @param {string} options.url - URL of a document to analyze
 * @param {Object} options.config - API configuration
 * @param {function} onChunk - Callback for each text chunk
 * @returns {Promise<string>} - The complete rewritten text
 */
export declare function rewriteStreaming(text: any, prompt: string | undefined, options: {} | undefined, onChunk: any, onDone: any): Promise<string>;
/**
 * Rewrite text based on a prompt (non-streaming)
 * @param {string} text - Text to rewrite
 * @param {string} prompt - User instructions for rewriting
 * @param {Object} options - Additional options
 * @param {string} options.documentXml - Document XML for context
 * @param {string} options.url - URL of a document to analyze
 * @param {Object} options.config - API configuration
 * @returns {Promise<string>} - The rewritten text
 */
export declare function rewrite(text: any, prompt?: string, options?: {}): Promise<any>;
/**
 * Converts markdown-style formatting in the document text to ProseMirror's native formatting.
 * Uses a node-aware approach that safely handles formatting across node boundaries.
 *
 * This function processes the entire document content and applies formatting rules defined in formatRegistry.
 * It handles cases where formatting markers (like **bold**) span across multiple text nodes by tracking
 * node positions and boundaries. The function works from the end of the document to the start to avoid
 * position shifts when making replacements.
 *
 * @param {Object} editor - The ProseMirror editor instance containing the document state and view
 */
export declare function formatDocument(editor: any): void;
//# sourceMappingURL=ai-helpers.d.ts.map