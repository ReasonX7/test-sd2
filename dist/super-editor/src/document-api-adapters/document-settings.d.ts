import { XmlElement } from './helpers/sections-xml';
export interface ConverterWithDocumentSettings {
    convertedXml?: Record<string, unknown>;
    pageStyles?: {
        alternateHeaders?: boolean;
    };
}
/**
 * Read-only lookup: returns the existing settings root without creating parts.
 * Returns null when word/settings.xml is absent.
 */
export declare function readSettingsRoot(converter: ConverterWithDocumentSettings): XmlElement | null;
/**
 * Navigate to the `w:settings` root element inside the given part XML.
 *
 * Must be called from inside a `mutatePart` callback where the part is
 * guaranteed to exist (via `settingsPartDescriptor.ensurePart`). If the
 * `w:settings` element is missing, a fallback root is created in place.
 */
export declare function ensureSettingsRoot(part: XmlElement): XmlElement;
/**
 * Reads `w:defaultTableStyle` from settings.xml.
 * Returns the style ID (`w:val`) or null if not present.
 */
export declare function readDefaultTableStyle(settingsRoot: XmlElement): string | null;
/**
 * Sets `w:defaultTableStyle` in settings.xml to the given style ID.
 * Creates the element if absent, replaces it if already present.
 */
export declare function setDefaultTableStyle(settingsRoot: XmlElement, styleId: string): void;
/**
 * Removes `w:defaultTableStyle` from settings.xml.
 */
export declare function removeDefaultTableStyle(settingsRoot: XmlElement): void;
export declare function hasOddEvenHeadersFooters(settingsRoot: XmlElement): boolean;
export declare function setOddEvenHeadersFooters(settingsRoot: XmlElement, enabled: boolean): boolean;
//# sourceMappingURL=document-settings.d.ts.map