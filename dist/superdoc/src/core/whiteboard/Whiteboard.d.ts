import { EventEmitter } from '../EventEmitter';
/**
 * @typedef {{ width: number, height: number, originalWidth?: number, originalHeight?: number }} WhiteboardPageSize
 * @typedef {{ strokes?: any[], text?: any[], images?: any[] }} WhiteboardPageData
 * @typedef {{ pages?: Record<string, WhiteboardPageData> }} WhiteboardData
 * @typedef {{
 *  Renderer?: any,
 *  superdoc?: any,
 *  enabled?: boolean,
 *  onChange?: (data: WhiteboardData) => void,
 *  onSetData?: (pages: WhiteboardPage[]) => void,
 *  onEnabledChange?: (enabled: boolean) => void,
 * }} WhiteboardInit
 */
/**
 * Whiteboard manager for multi-page annotations.
 */
export declare class Whiteboard extends EventEmitter {
    #private;
    /**
     * Initialize the whiteboard instance.
     * @param {WhiteboardInit} [props]
     */
    constructor(props?: {});
    /**
     * Register items for a UI palette type (e.g. stickers, comments).
     * @param {string} type
     * @param {any[]} items
     */
    register(type: any, items: any): void;
    /**
     * Get registered items by type.
     * @param {string} type
     * @returns {any[] | undefined}
     */
    getType(type: any): any;
    /**
     * Set current tool for all pages.
     * @param {string} tool
     */
    setTool(tool: any): void;
    /**
     * Get current tool.
     * @returns {string}
     */
    getTool(): string;
    /**
     * Enable/disable interactivity for all pages.
     * @param {boolean} enabled
     */
    setEnabled(enabled: any): void;
    /**
     * @returns {boolean}
     */
    isEnabled(): boolean;
    /**
     * Set overlay opacity.
     * @param {number} opacity
     */
    setOpacity(opacity: any): void;
    /**
     * @returns {number}
     */
    getOpacity(): number;
    /**
     * Return all page instances.
     * @returns {WhiteboardPage[]}
     */
    getPages(): any[];
    /**
     * Re-render all pages.
     */
    rerender(): void;
    /**
     * Set size for a page (creates page if missing).
     * @param {number} pageIndex
     * @param {WhiteboardPageSize} size
     */
    setPageSize(pageIndex: any, size: any): void;
    /**
     * Get a page by index.
     * @param {number} pageIndex
     * @returns {WhiteboardPage}
     */
    getPage(pageIndex: any): any;
    /**
     * Serialize whiteboard data.
     * @returns {WhiteboardData}
     */
    getWhiteboardData(): {
        pages: {};
        meta: {
            pageSizes: {};
        };
        version: number;
    };
    /**
     * Load whiteboard data from JSON.
     * @param {WhiteboardData} json
     */
    setWhiteboardData(json: any): void;
}
//# sourceMappingURL=Whiteboard.d.ts.map