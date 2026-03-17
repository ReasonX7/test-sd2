import { createNumberingValidator } from './numbering/numbering-validator';
import { createRelationshipsValidator } from './relationships/relationships-validator';
/**
 * @typedef {Object} XmlValidator
 * @property {import('../../types').XmlValidator} numberingValidator - Validator for numbering.xml file.
 */
export declare const XmlValidators: {
    numberingValidator: typeof createNumberingValidator;
    relationshipsValidator: typeof createRelationshipsValidator;
};
//# sourceMappingURL=index.d.ts.map