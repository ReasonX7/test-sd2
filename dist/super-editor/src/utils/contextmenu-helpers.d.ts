/**
 * Determine if the native context menu should be allowed to appear.
 * We bypass the custom menu when the user explicitly requests the system menu
 * via modifier keys or when the event originated from a keyboard invocation.
 * @param {MouseEvent} event
 * @returns {boolean}
 */
declare const shouldAllowNativeContextMenu: (event: any) => boolean;
export { shouldAllowNativeContextMenu };
export declare const shouldBypassContextMenu: (event: any) => boolean;
export declare const shouldUseNativeContextMenu: (event: any) => boolean;
//# sourceMappingURL=contextmenu-helpers.d.ts.map