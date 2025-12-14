import {createSystem, defaultConfig} from "@chakra-ui/react";

export const system = createSystem(defaultConfig, {
    theme: {
        tokens: {
            fonts: {
                heading: {
                    value: "Alan Sans, sans-serif",
                },
                body: {
                    value: "Alan Sans, sans-serif"
                }
            },
            colors: {
                primary: {
                    500: {value: "hsl(295, 25%, 48%)"},
                    600: {value: "hsl(295, 25%, 43%)"}
                }
            }
        },
        semanticTokens: {
            colors: {
                bg: {
                    value: "hsl(35, 94%, 94%)"
                },
                accentBg: {
                    400: {
                        value: "hsl(35, 90%, 90%)"
                    },
                    500: {
                        value: "hsl(35, 80%, 88%)"
                    },
                    600: {
                        value: "hsl(35, 75%, 85%)"
                    }
                },
                headerBg: {
                    value: "hsl(0, 0%, 100%)"
                },
                text: {
                    value: "hsl(240, 13%, 22%)"
                },
                pageTitle: {
                    value: "hsl(19, 49%, 48%)"
                },
                headerBorder: {
                    value: "hsl(20, 54%, 69%)"
                },
                gameCardText: {
                    value: "hsl(0, 0%, 100%)"
                },
                gameCardBg: {
                    value: "colors.primary.500"
                },
                gameCardBorder: {
                    value: "colors.primary.600"
                }
            }
        }
    }
})