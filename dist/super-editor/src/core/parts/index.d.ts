/**
 * Centralized document parts system.
 *
 * All non-`word/document.xml` runtime mutations route through this module.
 */
export type { PartId, PartSectionId, PartDescriptor, CommitContext, DeleteContext, MutatePartRequest, CreatePartRequest, DeletePartRequest, PartOperation, MutatePartsRequest, MutatePartResult, MutatePartsResult, PartChangedEvent, } from './types';
export { registerPartDescriptor, getPartDescriptor, hasPartDescriptor, clearPartDescriptors, } from './registry/part-registry';
export { getPart, hasPart, setPart, removePart, clonePart } from './store/part-store';
export { mutatePart, mutateParts } from './mutation/mutate-part';
export { registerInvalidationHandler, removeInvalidationHandler, applyPartInvalidation, clearInvalidationHandlers, } from './invalidation/part-invalidation-registry';
//# sourceMappingURL=index.d.ts.map