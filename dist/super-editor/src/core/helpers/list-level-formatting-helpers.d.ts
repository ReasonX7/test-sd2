/**
 * Find the `w:lvl` element for a given level index within an abstract definition.
 * @param {Object} abstract - The raw `w:abstractNum` XML node.
 * @param {number} ilvl - Level index (0–8).
 * @returns {Object | undefined} The `w:lvl` element, or undefined if not found.
 */
declare function findLevelElement(abstract: any, ilvl: any): any;
/**
 * Check whether a level element exists in an abstract definition.
 * @param {import('../Editor').Editor} editor
 * @param {number} abstractNumId
 * @param {number} ilvl
 * @returns {boolean}
 */
declare function hasLevel(editor: any, abstractNumId: any, ilvl: any): boolean;
/**
 * Read all formatting properties from a raw `w:lvl` element.
 * @param {Object} lvlEl
 * @param {number} ilvl
 * @returns {{ level: number, numFmt?: string, lvlText?: string, start?: number, alignment?: string, indents?: { left?: number, hanging?: number, firstLine?: number }, trailingCharacter?: string, markerFont?: string, pictureBulletId?: number }}
 */
declare function readLevelProperties(lvlEl: any, ilvl: any): {
    level: any;
};
/**
 * @param {import('../Editor').Editor} editor
 * @param {number} abstractNumId
 * @param {number} ilvl
 * @param {{ numFmt: string, lvlText: string, start?: number }} params
 * @returns {boolean}
 */
declare function setLevelNumberingFormat(editor: any, abstractNumId: any, ilvl: any, params: any): boolean;
/**
 * @param {import('../Editor').Editor} editor
 * @param {number} abstractNumId
 * @param {number} ilvl
 * @param {string} markerText
 * @returns {boolean}
 */
declare function setLevelBulletMarker(editor: any, abstractNumId: any, ilvl: any, markerText: any): boolean;
/**
 * @param {import('../Editor').Editor} editor
 * @param {number} abstractNumId
 * @param {number} ilvl
 * @param {number} pictureBulletId
 * @returns {boolean}
 */
declare function setLevelPictureBulletId(editor: any, abstractNumId: any, ilvl: any, pictureBulletId: any): boolean;
/**
 * @param {import('../Editor').Editor} editor
 * @param {number} abstractNumId
 * @param {number} ilvl
 * @param {string} alignment
 * @returns {boolean}
 */
declare function setLevelAlignment(editor: any, abstractNumId: any, ilvl: any, alignment: any): boolean;
/**
 * @param {import('../Editor').Editor} editor
 * @param {number} abstractNumId
 * @param {number} ilvl
 * @param {{ left?: number, hanging?: number, firstLine?: number }} indents
 * @returns {boolean}
 */
declare function setLevelIndents(editor: any, abstractNumId: any, ilvl: any, indents: any): boolean;
/**
 * @param {import('../Editor').Editor} editor
 * @param {number} abstractNumId
 * @param {number} ilvl
 * @param {string} trailingCharacter
 * @returns {boolean}
 */
declare function setLevelTrailingCharacter(editor: any, abstractNumId: any, ilvl: any, trailingCharacter: any): boolean;
/**
 * @param {import('../Editor').Editor} editor
 * @param {number} abstractNumId
 * @param {number} ilvl
 * @param {string} fontFamily
 * @returns {boolean}
 */
declare function setLevelMarkerFont(editor: any, abstractNumId: any, ilvl: any, fontFamily: any): boolean;
/**
 * @param {import('../Editor').Editor} editor
 * @param {number} numId
 * @param {number} ilvl
 * @returns {boolean}
 */
declare function hasLevelOverride(editor: any, numId: any, ilvl: any): any;
/**
 * @param {import('../Editor').Editor} editor
 * @param {number} numId
 * @param {number} ilvl
 * @returns {boolean}
 */
declare function clearLevelOverride(editor: any, numId: any, ilvl: any): boolean;
/**
 * @param {import('../Editor').Editor} editor
 * @param {number} abstractNumId
 * @param {number[] | undefined} levels
 * @returns {{ version: 1, levels: Array<Object> } | null}
 */
declare function captureTemplate(editor: any, abstractNumId: any, levels: any): {
    version: number;
    levels: {
        level: any;
    }[];
} | null;
/**
 * @param {import('../Editor').Editor} editor
 * @param {number} abstractNumId
 * @param {{ version: number, levels: Array<Object> }} template
 * @param {number[] | undefined} levels
 * @returns {{ changed: boolean, error?: string }}
 */
declare function applyTemplateToAbstract(editor: any, abstractNumId: any, template: any, levels: any): {
    changed: boolean;
    error: string;
} | {
    changed: boolean;
    error?: undefined;
};
declare function getPresetTemplate(presetId: any): any;
export declare const LevelFormattingHelpers: {
    readLevelProperties: typeof readLevelProperties;
    findLevelElement: typeof findLevelElement;
    hasLevel: typeof hasLevel;
    setLevelNumberingFormat: typeof setLevelNumberingFormat;
    setLevelBulletMarker: typeof setLevelBulletMarker;
    setLevelPictureBulletId: typeof setLevelPictureBulletId;
    setLevelAlignment: typeof setLevelAlignment;
    setLevelIndents: typeof setLevelIndents;
    setLevelTrailingCharacter: typeof setLevelTrailingCharacter;
    setLevelMarkerFont: typeof setLevelMarkerFont;
    hasLevelOverride: typeof hasLevelOverride;
    clearLevelOverride: typeof clearLevelOverride;
    captureTemplate: typeof captureTemplate;
    applyTemplateToAbstract: typeof applyTemplateToAbstract;
    getPresetTemplate: typeof getPresetTemplate;
    PRESET_TEMPLATES: {};
};
export {};
//# sourceMappingURL=list-level-formatting-helpers.d.ts.map