/**
 * @typedef {Object} CommentsXmlDefinitions
 * @property {Object} COMMENTS_XML_DEF - XML definition for the basic comments structure.
 * @property {Object} COMMENTS_EXTENDED_XML_DEF - XML definition for extended comments.
 * @property {Object} COMMENTS_EXTENSIBLE_XML_DEF - XML definition for extensible comments.
 * @property {Object} COMMENTS_IDS_XML_DEF - XML definition for comment identifiers.
 * @property {Object} DOCUMENT_RELS_XML_DEF - XML definition for document relationships.
 * @property {Object} PEOPLE_XML_DEF - XML definition for people-related information.
 */
export declare const DEFAULT_DOCX_DEFS: {
    'xmlns:wpc': string;
    'xmlns:cx': string;
    'xmlns:cx1': string;
    'xmlns:cx2': string;
    'xmlns:cx3': string;
    'xmlns:cx4': string;
    'xmlns:cx5': string;
    'xmlns:cx6': string;
    'xmlns:cx7': string;
    'xmlns:cx8': string;
    'xmlns:mc': string;
    'xmlns:aink': string;
    'xmlns:am3d': string;
    'xmlns:o': string;
    'xmlns:oel': string;
    'xmlns:r': string;
    'xmlns:m': string;
    'xmlns:v': string;
    'xmlns:wp14': string;
    'xmlns:wp': string;
    'xmlns:a': string;
    'xmlns:pic': string;
    'xmlns:c': string;
    'xmlns:dgm': string;
    'xmlns:lc': string;
    'xmlns:w10': string;
    'xmlns:w': string;
    'xmlns:w14': string;
    'xmlns:w15': string;
    'xmlns:w16cex': string;
    'xmlns:w16cid': string;
    'xmlns:w16': string;
    'xmlns:w16du': string;
    'xmlns:w16sdtdh': string;
    'xmlns:w16sdtfl': string;
    'xmlns:w16se': string;
    'xmlns:wpg': string;
    'xmlns:wpi': string;
    'xmlns:wne': string;
    'xmlns:wps': string;
    'mc:Ignorable': string;
};
export declare const DEFAULT_CUSTOM_XML: {
    elements: {
        type: string;
        name: string;
        attributes: {
            xmlns: string;
            'xmlns:vt': string;
        };
        elements: never[];
    }[];
};
export declare const COMMENT_REF: {
    type: string;
    name: string;
    elements: ({
        type: string;
        name: string;
        elements: {
            type: string;
            name: string;
            attributes: {
                'w:val': string;
            };
        }[];
    } | {
        type: string;
        name: string;
        elements?: undefined;
    })[];
};
export declare const DEFAULT_LINKED_STYLES: {
    Normal: {
        type: string;
        name: string;
        attributes: {
            'w:type': string;
            'w:default': string;
            'w:styleId': string;
        };
        elements: ({
            type: string;
            name: string;
            attributes: {
                'w:val': string;
            };
        } | {
            type: string;
            name: string;
            attributes?: undefined;
        })[];
    };
    Title: {
        type: string;
        name: string;
        attributes: {
            'w:type': string;
            'w:styleId': string;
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
            attributes?: undefined;
            elements?: undefined;
        } | {
            type: string;
            name: string;
            elements: ({
                type: string;
                name: string;
                attributes: {
                    'w:after': string;
                };
            } | {
                type: string;
                name: string;
                attributes?: undefined;
            })[];
            attributes?: undefined;
        } | {
            type: string;
            name: string;
            elements: ({
                type: string;
                name: string;
                attributes: {
                    'w:asciiTheme': string;
                    'w:eastAsiaTheme': string;
                    'w:hAnsiTheme': string;
                    'w:cstheme': string;
                    'w:val'?: undefined;
                };
            } | {
                type: string;
                name: string;
                attributes: {
                    'w:val': string;
                    'w:asciiTheme'?: undefined;
                    'w:eastAsiaTheme'?: undefined;
                    'w:hAnsiTheme'?: undefined;
                    'w:cstheme'?: undefined;
                };
            })[];
            attributes?: undefined;
        })[];
    };
    Subtitle: {
        type: string;
        name: string;
        attributes: {
            'w:type': string;
            'w:styleId': string;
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
            attributes?: undefined;
            elements?: undefined;
        } | {
            type: string;
            name: string;
            elements: ({
                type: string;
                name: string;
                elements: {
                    type: string;
                    name: string;
                    attributes: {
                        'w:val': string;
                    };
                }[];
                attributes?: undefined;
            } | {
                type: string;
                name: string;
                attributes: {
                    'w:after': string;
                };
                elements?: undefined;
            })[];
            attributes?: undefined;
        } | {
            type: string;
            name: string;
            elements: ({
                type: string;
                name: string;
                attributes: {
                    'w:asciiTheme': string;
                    'w:eastAsiaTheme': string;
                    'w:hAnsiTheme': string;
                    'w:cstheme': string;
                    'w:val'?: undefined;
                    'w:themeColor'?: undefined;
                    'w:themeTint'?: undefined;
                };
            } | {
                type: string;
                name: string;
                attributes: {
                    'w:val': string;
                    'w:themeColor': string;
                    'w:themeTint': string;
                    'w:asciiTheme'?: undefined;
                    'w:eastAsiaTheme'?: undefined;
                    'w:hAnsiTheme'?: undefined;
                    'w:cstheme'?: undefined;
                };
            } | {
                type: string;
                name: string;
                attributes: {
                    'w:val': string;
                    'w:asciiTheme'?: undefined;
                    'w:eastAsiaTheme'?: undefined;
                    'w:hAnsiTheme'?: undefined;
                    'w:cstheme'?: undefined;
                    'w:themeColor'?: undefined;
                    'w:themeTint'?: undefined;
                };
            })[];
            attributes?: undefined;
        })[];
    };
    Heading1: {
        type: string;
        name: string;
        attributes: {
            'w:type': string;
            'w:styleId': string;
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
            attributes?: undefined;
            elements?: undefined;
        } | {
            type: string;
            name: string;
            elements: ({
                type: string;
                name: string;
                attributes?: undefined;
            } | {
                type: string;
                name: string;
                attributes: {
                    'w:before': string;
                    'w:after': string;
                    'w:val'?: undefined;
                };
            } | {
                type: string;
                name: string;
                attributes: {
                    'w:val': string;
                    'w:before'?: undefined;
                    'w:after'?: undefined;
                };
            })[];
            attributes?: undefined;
        } | {
            type: string;
            name: string;
            elements: ({
                type: string;
                name: string;
                attributes: {
                    'w:asciiTheme': string;
                    'w:eastAsiaTheme': string;
                    'w:hAnsiTheme': string;
                    'w:cstheme': string;
                    'w:val'?: undefined;
                    'w:themeColor'?: undefined;
                    'w:themeShade'?: undefined;
                };
            } | {
                type: string;
                name: string;
                attributes: {
                    'w:val': string;
                    'w:themeColor': string;
                    'w:themeShade': string;
                    'w:asciiTheme'?: undefined;
                    'w:eastAsiaTheme'?: undefined;
                    'w:hAnsiTheme'?: undefined;
                    'w:cstheme'?: undefined;
                };
            } | {
                type: string;
                name: string;
                attributes: {
                    'w:val': string;
                    'w:asciiTheme'?: undefined;
                    'w:eastAsiaTheme'?: undefined;
                    'w:hAnsiTheme'?: undefined;
                    'w:cstheme'?: undefined;
                    'w:themeColor'?: undefined;
                    'w:themeShade'?: undefined;
                };
            })[];
            attributes?: undefined;
        })[];
    };
    Heading2: {
        type: string;
        name: string;
        attributes: {
            'w:type': string;
            'w:styleId': string;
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
            attributes?: undefined;
            elements?: undefined;
        } | {
            type: string;
            name: string;
            elements: ({
                type: string;
                name: string;
                attributes?: undefined;
            } | {
                type: string;
                name: string;
                attributes: {
                    'w:before': string;
                    'w:after': string;
                    'w:val'?: undefined;
                };
            } | {
                type: string;
                name: string;
                attributes: {
                    'w:val': string;
                    'w:before'?: undefined;
                    'w:after'?: undefined;
                };
            })[];
            attributes?: undefined;
        } | {
            type: string;
            name: string;
            elements: ({
                type: string;
                name: string;
                attributes: {
                    'w:asciiTheme': string;
                    'w:eastAsiaTheme': string;
                    'w:hAnsiTheme': string;
                    'w:cstheme': string;
                    'w:val'?: undefined;
                    'w:themeColor'?: undefined;
                    'w:themeShade'?: undefined;
                };
            } | {
                type: string;
                name: string;
                attributes: {
                    'w:val': string;
                    'w:themeColor': string;
                    'w:themeShade': string;
                    'w:asciiTheme'?: undefined;
                    'w:eastAsiaTheme'?: undefined;
                    'w:hAnsiTheme'?: undefined;
                    'w:cstheme'?: undefined;
                };
            } | {
                type: string;
                name: string;
                attributes: {
                    'w:val': string;
                    'w:asciiTheme'?: undefined;
                    'w:eastAsiaTheme'?: undefined;
                    'w:hAnsiTheme'?: undefined;
                    'w:cstheme'?: undefined;
                    'w:themeColor'?: undefined;
                    'w:themeShade'?: undefined;
                };
            })[];
            attributes?: undefined;
        })[];
    };
    Heading3: {
        type: string;
        name: string;
        attributes: {
            'w:type': string;
            'w:styleId': string;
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
            attributes?: undefined;
            elements?: undefined;
        } | {
            type: string;
            name: string;
            elements: ({
                type: string;
                name: string;
                attributes?: undefined;
            } | {
                type: string;
                name: string;
                attributes: {
                    'w:before': string;
                    'w:after': string;
                    'w:val'?: undefined;
                };
            } | {
                type: string;
                name: string;
                attributes: {
                    'w:val': string;
                    'w:before'?: undefined;
                    'w:after'?: undefined;
                };
            })[];
            attributes?: undefined;
        } | {
            type: string;
            name: string;
            elements: ({
                type: string;
                name: string;
                attributes: {
                    'w:eastAsiaTheme': string;
                    'w:cstheme': string;
                    'w:val'?: undefined;
                    'w:themeColor'?: undefined;
                    'w:themeShade'?: undefined;
                };
            } | {
                type: string;
                name: string;
                attributes: {
                    'w:val': string;
                    'w:themeColor': string;
                    'w:themeShade': string;
                    'w:eastAsiaTheme'?: undefined;
                    'w:cstheme'?: undefined;
                };
            } | {
                type: string;
                name: string;
                attributes: {
                    'w:val': string;
                    'w:eastAsiaTheme'?: undefined;
                    'w:cstheme'?: undefined;
                    'w:themeColor'?: undefined;
                    'w:themeShade'?: undefined;
                };
            })[];
            attributes?: undefined;
        })[];
    };
    Hyperlink: {
        type: string;
        name: string;
        attributes: {
            'w:styleId': string;
            'w:type': string;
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
            attributes?: undefined;
            elements?: undefined;
        } | {
            type: string;
            name: string;
            elements: ({
                type: string;
                name: string;
                attributes: {
                    'w:themeColor': string;
                    'w:val': string;
                };
            } | {
                type: string;
                name: string;
                attributes: {
                    'w:val': string;
                    'w:themeColor'?: undefined;
                };
            })[];
            attributes?: undefined;
        })[];
    };
};
export declare const COMMENTS_XML_DEF: {
    declaration: {
        attributes: {
            version: string;
            encoding: string;
            standalone: string;
        };
    };
    elements: {
        type: string;
        name: string;
        attributes: {
            'xmlns:wpc': string;
            'xmlns:cx': string;
            'xmlns:cx1': string;
            'xmlns:cx2': string;
            'xmlns:cx3': string;
            'xmlns:cx4': string;
            'xmlns:cx5': string;
            'xmlns:cx6': string;
            'xmlns:cx7': string;
            'xmlns:cx8': string;
            'xmlns:mc': string;
            'xmlns:aink': string;
            'xmlns:am3d': string;
            'xmlns:o': string;
            'xmlns:oel': string;
            'xmlns:r': string;
            'xmlns:m': string;
            'xmlns:v': string;
            'xmlns:wp14': string;
            'xmlns:wp': string;
            'xmlns:w10': string;
            'xmlns:w': string;
            'xmlns:w14': string;
            'xmlns:w15': string;
            'xmlns:w16cex': string;
            'xmlns:w16cid': string;
            'xmlns:w16': string;
            'xmlns:w16du': string;
            'xmlns:w16sdtdh': string;
            'xmlns:w16sdtfl': string;
            'xmlns:w16se': string;
            'xmlns:wpg': string;
            'xmlns:wpi': string;
            'xmlns:wne': string;
            'xmlns:wps': string;
            'mc:Ignorable': string;
        };
        elements: never[];
    }[];
};
export declare const FOOTNOTES_XML_DEF: {
    declaration: {
        attributes: {
            version: string;
            encoding: string;
            standalone: string;
        };
    };
    elements: {
        type: string;
        name: string;
        attributes: {
            'xmlns:wpc': string;
            'xmlns:cx': string;
            'xmlns:cx1': string;
            'xmlns:cx2': string;
            'xmlns:cx3': string;
            'xmlns:cx4': string;
            'xmlns:cx5': string;
            'xmlns:cx6': string;
            'xmlns:cx7': string;
            'xmlns:cx8': string;
            'xmlns:mc': string;
            'xmlns:aink': string;
            'xmlns:am3d': string;
            'xmlns:o': string;
            'xmlns:oel': string;
            'xmlns:r': string;
            'xmlns:m': string;
            'xmlns:v': string;
            'xmlns:wp14': string;
            'xmlns:wp': string;
            'xmlns:w10': string;
            'xmlns:w': string;
            'xmlns:w14': string;
            'xmlns:w15': string;
            'xmlns:w16cex': string;
            'xmlns:w16cid': string;
            'xmlns:w16': string;
            'xmlns:w16du': string;
            'xmlns:w16sdtdh': string;
            'xmlns:w16sdtfl': string;
            'xmlns:w16se': string;
            'xmlns:wpg': string;
            'xmlns:wpi': string;
            'xmlns:wne': string;
            'xmlns:wps': string;
            'mc:Ignorable': string;
        };
        elements: never[];
    }[];
};
export declare const COMMENTS_EXTENDED_XML_DEF: {
    declaration: {
        attributes: {
            version: string;
            encoding: string;
            standalone: string;
        };
    };
    elements: {
        type: string;
        name: string;
        attributes: {
            'xmlns:wpc': string;
            'xmlns:cx': string;
            'xmlns:cx1': string;
            'xmlns:cx2': string;
            'xmlns:cx3': string;
            'xmlns:cx4': string;
            'xmlns:cx5': string;
            'xmlns:cx6': string;
            'xmlns:cx7': string;
            'xmlns:cx8': string;
            'xmlns:mc': string;
            'xmlns:aink': string;
            'xmlns:am3d': string;
            'xmlns:o': string;
            'xmlns:oel': string;
            'xmlns:r': string;
            'xmlns:m': string;
            'xmlns:v': string;
            'xmlns:wp14': string;
            'xmlns:wp': string;
            'xmlns:w10': string;
            'xmlns:w': string;
            'xmlns:w14': string;
            'xmlns:w15': string;
            'xmlns:w16cex': string;
            'xmlns:w16cid': string;
            'xmlns:w16': string;
            'xmlns:w16du': string;
            'xmlns:w16sdtdh': string;
            'xmlns:w16sdtfl': string;
            'xmlns:w16se': string;
            'xmlns:wpg': string;
            'xmlns:wpi': string;
            'xmlns:wne': string;
            'xmlns:wps': string;
            'mc:Ignorable': string;
        };
        elements: never[];
    }[];
};
export declare const COMMENTS_EXTENSIBLE_XML_DEF: {
    declaration: {
        attributes: {
            version: string;
            encoding: string;
            standalone: string;
        };
    };
    elements: {
        type: string;
        name: string;
        attributes: {
            'xmlns:wpc': string;
            'xmlns:cx': string;
            'xmlns:cx1': string;
            'xmlns:cx2': string;
            'xmlns:cx3': string;
            'xmlns:cx4': string;
            'xmlns:cx5': string;
            'xmlns:cx6': string;
            'xmlns:cx7': string;
            'xmlns:cx8': string;
            'xmlns:cr': string;
            'xmlns:mc': string;
            'xmlns:aink': string;
            'xmlns:am3d': string;
            'xmlns:o': string;
            'xmlns:oel': string;
            'xmlns:r': string;
            'xmlns:m': string;
            'xmlns:v': string;
            'xmlns:wp14': string;
            'xmlns:wp': string;
            'xmlns:w10': string;
            'xmlns:w': string;
            'xmlns:w14': string;
            'xmlns:w15': string;
            'xmlns:w16cex': string;
            'xmlns:w16cid': string;
            'xmlns:w16': string;
            'xmlns:w16du': string;
            'xmlns:w16sdtdh': string;
            'xmlns:w16sdtfl': string;
            'xmlns:w16se': string;
            'xmlns:wpg': string;
            'xmlns:wpi': string;
            'xmlns:wne': string;
            'xmlns:wps': string;
            'mc:Ignorable': string;
        };
        elements: never[];
    }[];
};
export declare const COMMENTS_IDS_XML_DEF: {
    declaration: {
        attributes: {
            version: string;
            encoding: string;
            standalone: string;
        };
    };
    elements: {
        type: string;
        name: string;
        attributes: {
            'xmlns:wpc': string;
            'xmlns:cx': string;
            'xmlns:cx1': string;
            'xmlns:cx2': string;
            'xmlns:cx3': string;
            'xmlns:cx4': string;
            'xmlns:cx5': string;
            'xmlns:cx6': string;
            'xmlns:cx7': string;
            'xmlns:cx8': string;
            'xmlns:mc': string;
            'xmlns:aink': string;
            'xmlns:am3d': string;
            'xmlns:o': string;
            'xmlns:oel': string;
            'xmlns:r': string;
            'xmlns:m': string;
            'xmlns:v': string;
            'xmlns:wp14': string;
            'xmlns:wp': string;
            'xmlns:w10': string;
            'xmlns:w': string;
            'xmlns:w14': string;
            'xmlns:w15': string;
            'xmlns:w16cex': string;
            'xmlns:w16cid': string;
            'xmlns:w16': string;
            'xmlns:w16du': string;
            'xmlns:w16sdtdh': string;
            'xmlns:w16sdtfl': string;
            'xmlns:w16se': string;
            'xmlns:wpg': string;
            'xmlns:wpi': string;
            'xmlns:wne': string;
            'xmlns:wps': string;
            'mc:Ignorable': string;
        };
        elements: never[];
    }[];
};
export declare const DOCUMENT_RELS_XML_DEF: {
    declaration: {
        attributes: {
            version: string;
            encoding: string;
            standalone: string;
        };
    };
    elements: {
        type: string;
        name: string;
        attributes: {
            xmlns: string;
        };
        elements: {
            type: string;
            name: string;
            attributes: {
                Id: string;
                Type: string;
                Target: string;
            };
        }[];
    }[];
};
export declare const PEOPLE_XML_DEF: {
    declaration: {
        attributes: {
            version: string;
            encoding: string;
            standalone: string;
        };
    };
    elements: {
        type: string;
        name: string;
        attributes: {
            'xmlns:wpc': string;
            'xmlns:cx': string;
            'xmlns:cx1': string;
            'xmlns:cx2': string;
            'xmlns:cx3': string;
            'xmlns:cx4': string;
            'xmlns:cx5': string;
            'xmlns:cx6': string;
            'xmlns:cx7': string;
            'xmlns:cx8': string;
            'xmlns:mc': string;
            'xmlns:aink': string;
            'xmlns:am3d': string;
            'xmlns:o': string;
            'xmlns:oel': string;
            'xmlns:r': string;
            'xmlns:m': string;
            'xmlns:v': string;
            'xmlns:wp14': string;
            'xmlns:wp': string;
            'xmlns:w10': string;
            'xmlns:w': string;
            'xmlns:w14': string;
            'xmlns:w15': string;
            'xmlns:w16cex': string;
            'xmlns:w16cid': string;
            'xmlns:w16': string;
            'xmlns:w16du': string;
            'xmlns:w16sdtdh': string;
            'xmlns:w16sdtfl': string;
            'xmlns:w16se': string;
            'xmlns:wpg': string;
            'xmlns:wpi': string;
            'xmlns:wne': string;
            'xmlns:wps': string;
            'mc:Ignorable': string;
        };
        elements: {
            type: string;
            name: string;
            attributes: {
                'w15:author': string;
            };
            elements: never[];
        }[];
    }[];
};
/**
 * @type {CommentsXmlDefinitions}
 */
export declare const COMMENTS_XML_DEFINITIONS: {
    COMMENTS_XML_DEF: {
        declaration: {
            attributes: {
                version: string;
                encoding: string;
                standalone: string;
            };
        };
        elements: {
            type: string;
            name: string;
            attributes: {
                'xmlns:wpc': string;
                'xmlns:cx': string;
                'xmlns:cx1': string;
                'xmlns:cx2': string;
                'xmlns:cx3': string;
                'xmlns:cx4': string;
                'xmlns:cx5': string;
                'xmlns:cx6': string;
                'xmlns:cx7': string;
                'xmlns:cx8': string;
                'xmlns:mc': string;
                'xmlns:aink': string;
                'xmlns:am3d': string;
                'xmlns:o': string;
                'xmlns:oel': string;
                'xmlns:r': string;
                'xmlns:m': string;
                'xmlns:v': string;
                'xmlns:wp14': string;
                'xmlns:wp': string;
                'xmlns:w10': string;
                'xmlns:w': string;
                'xmlns:w14': string;
                'xmlns:w15': string;
                'xmlns:w16cex': string;
                'xmlns:w16cid': string;
                'xmlns:w16': string;
                'xmlns:w16du': string;
                'xmlns:w16sdtdh': string;
                'xmlns:w16sdtfl': string;
                'xmlns:w16se': string;
                'xmlns:wpg': string;
                'xmlns:wpi': string;
                'xmlns:wne': string;
                'xmlns:wps': string;
                'mc:Ignorable': string;
            };
            elements: never[];
        }[];
    };
    COMMENTS_EXTENDED_XML_DEF: {
        declaration: {
            attributes: {
                version: string;
                encoding: string;
                standalone: string;
            };
        };
        elements: {
            type: string;
            name: string;
            attributes: {
                'xmlns:wpc': string;
                'xmlns:cx': string;
                'xmlns:cx1': string;
                'xmlns:cx2': string;
                'xmlns:cx3': string;
                'xmlns:cx4': string;
                'xmlns:cx5': string;
                'xmlns:cx6': string;
                'xmlns:cx7': string;
                'xmlns:cx8': string;
                'xmlns:mc': string;
                'xmlns:aink': string;
                'xmlns:am3d': string;
                'xmlns:o': string;
                'xmlns:oel': string;
                'xmlns:r': string;
                'xmlns:m': string;
                'xmlns:v': string;
                'xmlns:wp14': string;
                'xmlns:wp': string;
                'xmlns:w10': string;
                'xmlns:w': string;
                'xmlns:w14': string;
                'xmlns:w15': string;
                'xmlns:w16cex': string;
                'xmlns:w16cid': string;
                'xmlns:w16': string;
                'xmlns:w16du': string;
                'xmlns:w16sdtdh': string;
                'xmlns:w16sdtfl': string;
                'xmlns:w16se': string;
                'xmlns:wpg': string;
                'xmlns:wpi': string;
                'xmlns:wne': string;
                'xmlns:wps': string;
                'mc:Ignorable': string;
            };
            elements: never[];
        }[];
    };
    COMMENTS_EXTENSIBLE_XML_DEF: {
        declaration: {
            attributes: {
                version: string;
                encoding: string;
                standalone: string;
            };
        };
        elements: {
            type: string;
            name: string;
            attributes: {
                'xmlns:wpc': string;
                'xmlns:cx': string;
                'xmlns:cx1': string;
                'xmlns:cx2': string;
                'xmlns:cx3': string;
                'xmlns:cx4': string;
                'xmlns:cx5': string;
                'xmlns:cx6': string;
                'xmlns:cx7': string;
                'xmlns:cx8': string;
                'xmlns:cr': string;
                'xmlns:mc': string;
                'xmlns:aink': string;
                'xmlns:am3d': string;
                'xmlns:o': string;
                'xmlns:oel': string;
                'xmlns:r': string;
                'xmlns:m': string;
                'xmlns:v': string;
                'xmlns:wp14': string;
                'xmlns:wp': string;
                'xmlns:w10': string;
                'xmlns:w': string;
                'xmlns:w14': string;
                'xmlns:w15': string;
                'xmlns:w16cex': string;
                'xmlns:w16cid': string;
                'xmlns:w16': string;
                'xmlns:w16du': string;
                'xmlns:w16sdtdh': string;
                'xmlns:w16sdtfl': string;
                'xmlns:w16se': string;
                'xmlns:wpg': string;
                'xmlns:wpi': string;
                'xmlns:wne': string;
                'xmlns:wps': string;
                'mc:Ignorable': string;
            };
            elements: never[];
        }[];
    };
    COMMENTS_IDS_XML_DEF: {
        declaration: {
            attributes: {
                version: string;
                encoding: string;
                standalone: string;
            };
        };
        elements: {
            type: string;
            name: string;
            attributes: {
                'xmlns:wpc': string;
                'xmlns:cx': string;
                'xmlns:cx1': string;
                'xmlns:cx2': string;
                'xmlns:cx3': string;
                'xmlns:cx4': string;
                'xmlns:cx5': string;
                'xmlns:cx6': string;
                'xmlns:cx7': string;
                'xmlns:cx8': string;
                'xmlns:mc': string;
                'xmlns:aink': string;
                'xmlns:am3d': string;
                'xmlns:o': string;
                'xmlns:oel': string;
                'xmlns:r': string;
                'xmlns:m': string;
                'xmlns:v': string;
                'xmlns:wp14': string;
                'xmlns:wp': string;
                'xmlns:w10': string;
                'xmlns:w': string;
                'xmlns:w14': string;
                'xmlns:w15': string;
                'xmlns:w16cex': string;
                'xmlns:w16cid': string;
                'xmlns:w16': string;
                'xmlns:w16du': string;
                'xmlns:w16sdtdh': string;
                'xmlns:w16sdtfl': string;
                'xmlns:w16se': string;
                'xmlns:wpg': string;
                'xmlns:wpi': string;
                'xmlns:wne': string;
                'xmlns:wps': string;
                'mc:Ignorable': string;
            };
            elements: never[];
        }[];
    };
    DOCUMENT_RELS_XML_DEF: {
        declaration: {
            attributes: {
                version: string;
                encoding: string;
                standalone: string;
            };
        };
        elements: {
            type: string;
            name: string;
            attributes: {
                xmlns: string;
            };
            elements: {
                type: string;
                name: string;
                attributes: {
                    Id: string;
                    Type: string;
                    Target: string;
                };
            }[];
        }[];
    };
    PEOPLE_XML_DEF: {
        declaration: {
            attributes: {
                version: string;
                encoding: string;
                standalone: string;
            };
        };
        elements: {
            type: string;
            name: string;
            attributes: {
                'xmlns:wpc': string;
                'xmlns:cx': string;
                'xmlns:cx1': string;
                'xmlns:cx2': string;
                'xmlns:cx3': string;
                'xmlns:cx4': string;
                'xmlns:cx5': string;
                'xmlns:cx6': string;
                'xmlns:cx7': string;
                'xmlns:cx8': string;
                'xmlns:mc': string;
                'xmlns:aink': string;
                'xmlns:am3d': string;
                'xmlns:o': string;
                'xmlns:oel': string;
                'xmlns:r': string;
                'xmlns:m': string;
                'xmlns:v': string;
                'xmlns:wp14': string;
                'xmlns:wp': string;
                'xmlns:w10': string;
                'xmlns:w': string;
                'xmlns:w14': string;
                'xmlns:w15': string;
                'xmlns:w16cex': string;
                'xmlns:w16cid': string;
                'xmlns:w16': string;
                'xmlns:w16du': string;
                'xmlns:w16sdtdh': string;
                'xmlns:w16sdtfl': string;
                'xmlns:w16se': string;
                'xmlns:wpg': string;
                'xmlns:wpi': string;
                'xmlns:wne': string;
                'xmlns:wps': string;
                'mc:Ignorable': string;
            };
            elements: {
                type: string;
                name: string;
                attributes: {
                    'w15:author': string;
                };
                elements: never[];
            }[];
        }[];
    };
};
//# sourceMappingURL=exporter-docx-defs.d.ts.map