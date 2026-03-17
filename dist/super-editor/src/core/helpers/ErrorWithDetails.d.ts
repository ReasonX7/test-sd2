/**
 * Custom error class which allows to pass additional details
 * @param {string} name - Error name
 * @param {string} message - Error message
 * @param {object} details - additional details from the calling context
 */
declare function ErrorWithDetails(name: any, message: any, details: any): void;
declare namespace ErrorWithDetails {
    var prototype: any;
}
export { ErrorWithDetails };
//# sourceMappingURL=ErrorWithDetails.d.ts.map