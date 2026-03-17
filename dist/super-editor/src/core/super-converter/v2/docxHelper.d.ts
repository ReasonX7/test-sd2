/**
 * @typedef {Object.<string, XmlNode>} ParsedDocx
 * this should have the `media` as a key for image handling
 */
/**
 * Convert docx to our inner representation
 * @param {{name: string, content: string}[]} docxAsXmlFileList
 * @returns {ParsedDocx}
 */
export declare const docxAsXmlFileList2ParsedDocx: (docxAsXmlFileList: any) => {};
export declare const parseXmlToJson: (xml: any) => any;
/**
 *
 * @param {ParsedDocx} parsedDocx
 * @param {string} [fallbackXml]
 */
export declare const getInitialJSON: (parsedDocx: any, fallbackXml?: string) => any;
//# sourceMappingURL=docxHelper.d.ts.map