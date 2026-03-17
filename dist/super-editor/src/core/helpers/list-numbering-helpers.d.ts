/**
 * Generate a new list definition for the given list type.
 * @param {Object} param0
 * @param {number} param0.numId
 * @param {Object} param0.listType
 * @param {number} [param0.level]
 * @param {string} [param0.start]
 * @param {string} [param0.text]
 * @param {string} [param0.fmt]
 * @param {string} [param0.markerFontFamily]
 * @param {import('../Editor').Editor} param0.editor
 * @returns {Object} The new abstract and num definitions.
 */
export declare const generateNewListDefinition: ({ numId, listType, level, start, text, fmt, editor, markerFontFamily }: {
    numId: any;
    listType: any;
    level: any;
    start: any;
    text: any;
    fmt: any;
    editor: any;
    markerFontFamily: any;
}) => {
    abstract: any;
    definition: any;
};
/**
 * Change the numId of a list definition and clone the abstract definition.
 * @param {number} numId
 * @param {number} level
 * @param {import("prosemirror-model").NodeType} listType
 * @param {import('../Editor').Editor} editor
 * @returns {number} The new numId for the list definition.
 */
export declare const changeNumIdSameAbstract: (numId: any, level: any, listType: any, editor: any) => never;
/**
 * Get the basic numbering ID tag for a list definition.
 * @param {number} numId
 * @param {number} abstractId
 * @returns {Object}
 */
export declare const getBasicNumIdTag: (numId: any, abstractId: any) => {
    type: string;
    name: string;
    attributes: {
        'w:numId': string;
    };
    elements: {
        name: string;
        attributes: {
            'w:val': string;
        };
    }[];
};
/**
 * Get a new list ID for the editor without creating a conflict.
 * @param {import('../Editor').Editor} editor
 * @param {string} [grouping]
 * @returns {number}
 */
export declare const getNewListId: (editor: any, grouping?: string) => number;
/**
 * Get the details of a list definition based on the numId and level.
 * Read-only — no migration needed (section 3.1).
 */
export declare const getListDefinitionDetails: ({ numId, level, listType, editor, tries }: {
    numId: any;
    level: any;
    listType?: undefined;
    editor: any;
    tries?: number | undefined;
}) => any;
export declare const hasListDefinition: (editor: any, numId: any, ilvl: any) => boolean;
/**
 * Get all list definitions grouped by numId and level.
 * Read-only — no migration needed.
 */
export declare const getAllListDefinitions: (editor: any) => {};
/**
 * Remove list definitions from the editor's numbering.
 * @param {string} listId
 * @param {import('../Editor').Editor} editor
 */
export declare const removeListDefinitions: (listId: any, editor: any) => void;
export declare const createListItemNodeJSON: ({ level, numId, contentNode }: {
    level: any;
    numId: any;
    contentNode: any;
}) => {
    type: string;
    attrs: {
        paragraphProperties: {
            numberingProperties: {
                numId: number;
                ilvl: number;
            };
        };
        numberingProperties: {
            numId: number;
            ilvl: number;
        };
    };
    content: any[];
};
export declare const createSchemaOrderedListNode: ({ level, numId, editor, contentNode }: {
    level: any;
    numId: any;
    editor: any;
    contentNode: any;
}) => any;
/**
 * Create a new list in the editor.
 * @param {Object} param0
 * @param {string|Object} param0.listType
 * @param {import('../Editor').Editor} param0.editor
 * @param {import("prosemirror-state").Transaction} param0.tr
 * @returns {Boolean}
 */
export declare const createNewList: ({ listType, tr, editor }: {
    listType: any;
    tr: any;
    editor: any;
}) => boolean;
export declare const replaceListWithNode: ({ tr, from, to, newNode }: {
    tr: any;
    from: any;
    to: any;
    newNode: any;
}) => void;
/**
 * Set or update a lvlOverride entry on an existing w:num definition.
 * @param {import('../Editor').Editor} editor
 * @param {number} numId
 * @param {number} ilvl
 * @param {{ startOverride?: number, lvlRestart?: number | null }} overrides
 */
export declare const setLvlOverride: (editor: any, numId: any, ilvl: any, overrides: any) => void;
/**
 * Remove a lvlOverride entry from an existing w:num definition.
 * @param {import('../Editor').Editor} editor
 * @param {number} numId
 * @param {number} ilvl
 */
export declare const removeLvlOverride: (editor: any, numId: any, ilvl: any) => void;
/**
 * Create a new w:num definition pointing to an existing abstractNumId.
 * @param {import('../Editor').Editor} editor
 * @param {number} abstractNumId
 * @param {{ copyOverridesFrom?: number }} [options]
 * @returns {{ numId: number, numDef: Object }}
 */
export declare const createNumDefinition: (editor: any, abstractNumId: any, options?: {}) => never;
/**
 * Set or remove w:lvlRestart on an abstract definition level.
 * @param {import('../Editor').Editor} editor
 * @param {number} abstractNumId
 * @param {number} ilvl
 * @param {number | null} restartAfterLevel
 */
export declare const setLvlRestartOnAbstract: (editor: any, abstractNumId: any, ilvl: any, restartAfterLevel: any) => void;
/**
 * ListHelpers is a collection of utility functions for managing lists in the editor.
 */
export declare const ListHelpers: {
    replaceListWithNode: ({ tr, from, to, newNode }: {
        tr: any;
        from: any;
        to: any;
        newNode: any;
    }) => void;
    getListDefinitionDetails: ({ numId, level, listType, editor, tries }: {
        numId: any;
        level: any;
        listType?: undefined;
        editor: any;
        tries?: number | undefined;
    }) => any;
    getAllListDefinitions: (editor: any) => {};
    generateNewListDefinition: ({ numId, listType, level, start, text, fmt, editor, markerFontFamily }: {
        numId: any;
        listType: any;
        level: any;
        start: any;
        text: any;
        fmt: any;
        editor: any;
        markerFontFamily: any;
    }) => {
        abstract: any;
        definition: any;
    };
    getBasicNumIdTag: (numId: any, abstractId: any) => {
        type: string;
        name: string;
        attributes: {
            'w:numId': string;
        };
        elements: {
            name: string;
            attributes: {
                'w:val': string;
            };
        }[];
    };
    getNewListId: (editor: any, grouping?: string) => number;
    hasListDefinition: (editor: any, numId: any, ilvl: any) => boolean;
    removeListDefinitions: (listId: any, editor: any) => void;
    setLvlOverride: (editor: any, numId: any, ilvl: any, overrides: any) => void;
    removeLvlOverride: (editor: any, numId: any, ilvl: any) => void;
    createNumDefinition: (editor: any, abstractNumId: any, options?: {}) => never;
    setLvlRestartOnAbstract: (editor: any, abstractNumId: any, ilvl: any, restartAfterLevel: any) => void;
    createNewList: ({ listType, tr, editor }: {
        listType: any;
        tr: any;
        editor: any;
    }) => boolean;
    createSchemaOrderedListNode: ({ level, numId, editor, contentNode }: {
        level: any;
        numId: any;
        editor: any;
        contentNode: any;
    }) => any;
    createListItemNodeJSON: ({ level, numId, contentNode }: {
        level: any;
        numId: any;
        contentNode: any;
    }) => {
        type: string;
        attrs: {
            paragraphProperties: {
                numberingProperties: {
                    numId: number;
                    ilvl: number;
                };
            };
            numberingProperties: {
                numId: number;
                ilvl: number;
            };
        };
        content: any[];
    };
    changeNumIdSameAbstract: (numId: any, level: any, listType: any, editor: any) => never;
    baseOrderedListDef: {
        type: string;
        name: string;
        attributes: {
            'w:abstractNumId': string;
            'w15:restartNumberingAfterBreak': string;
        };
        elements: ({
            type: string;
            name: string;
            attributes: {
                'w:val': string;
                'w:ilvl'?: undefined;
                'w:tplc'?: undefined;
                'w:tentative'?: undefined;
            };
            elements?: undefined;
        } | {
            type: string;
            name: string;
            attributes: {
                'w:ilvl': string;
                'w:tplc': string;
                'w:val'?: undefined;
                'w:tentative'?: undefined;
            };
            elements: ({
                type: string;
                name: string;
                attributes: {
                    'w:val': string;
                };
                elements?: undefined;
            } | {
                type: string;
                name: string;
                elements: {
                    type: string;
                    name: string;
                    attributes: {
                        'w:left': string;
                        'w:hanging': string;
                    };
                }[];
                attributes?: undefined;
            })[];
        } | {
            type: string;
            name: string;
            attributes: {
                'w:ilvl': string;
                'w:tplc': string;
                'w:tentative': string;
                'w:val'?: undefined;
            };
            elements: ({
                type: string;
                name: string;
                attributes: {
                    'w:val': string;
                };
                elements?: undefined;
            } | {
                type: string;
                name: string;
                elements: {
                    type: string;
                    name: string;
                    attributes: {
                        'w:left': string;
                        'w:hanging': string;
                    };
                }[];
                attributes?: undefined;
            })[];
        })[];
    };
    baseBulletList: {
        type: string;
        name: string;
        attributes: {
            'w:abstractNumId': string;
            'w15:restartNumberingAfterBreak': string;
        };
        elements: ({
            type: string;
            name: string;
            attributes: {
                'w:val': string;
                'w:ilvl'?: undefined;
                'w:tplc'?: undefined;
                'w:tentative'?: undefined;
            };
            elements?: undefined;
        } | {
            type: string;
            name: string;
            attributes: {
                'w:ilvl': string;
                'w:tplc': string;
                'w:val'?: undefined;
                'w:tentative'?: undefined;
            };
            elements: ({
                type: string;
                name: string;
                attributes: {
                    'w:val': string;
                };
                elements?: undefined;
            } | {
                type: string;
                name: string;
                elements: {
                    type: string;
                    name: string;
                    attributes: {
                        'w:left': string;
                        'w:hanging': string;
                    };
                }[];
                attributes?: undefined;
            } | {
                type: string;
                name: string;
                elements: {
                    type: string;
                    name: string;
                    attributes: {
                        'w:ascii': string;
                        'w:hAnsi': string;
                        'w:hint': string;
                    };
                }[];
                attributes?: undefined;
            })[];
        } | {
            type: string;
            name: string;
            attributes: {
                'w:ilvl': string;
                'w:tplc': string;
                'w:tentative': string;
                'w:val'?: undefined;
            };
            elements: ({
                type: string;
                name: string;
                attributes: {
                    'w:val': string;
                };
                elements?: undefined;
            } | {
                type: string;
                name: string;
                elements: {
                    type: string;
                    name: string;
                    attributes: {
                        'w:left': string;
                        'w:hanging': string;
                    };
                }[];
                attributes?: undefined;
            } | {
                type: string;
                name: string;
                elements: {
                    type: string;
                    name: string;
                    attributes: {
                        'w:ascii': string;
                        'w:hAnsi': string;
                        'w:cs': string;
                        'w:hint': string;
                    };
                }[];
                attributes?: undefined;
            })[];
        } | {
            type: string;
            name: string;
            attributes: {
                'w:ilvl': string;
                'w:tplc': string;
                'w:tentative': string;
                'w:val'?: undefined;
            };
            elements: ({
                type: string;
                name: string;
                attributes: {
                    'w:val': string;
                };
                elements?: undefined;
            } | {
                type: string;
                name: string;
                elements: {
                    type: string;
                    name: string;
                    attributes: {
                        'w:left': string;
                        'w:hanging': string;
                    };
                }[];
                attributes?: undefined;
            } | {
                type: string;
                name: string;
                elements: {
                    type: string;
                    name: string;
                    attributes: {
                        'w:ascii': string;
                        'w:hAnsi': string;
                        'w:hint': string;
                    };
                }[];
                attributes?: undefined;
            })[];
        })[];
    };
};
//# sourceMappingURL=list-numbering-helpers.d.ts.map