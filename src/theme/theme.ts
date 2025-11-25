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
                    value: {base: "#fef2e1", _dark: "#1b1c1d"}
                },
                headerBg: {
                    value: {base: "#ffffff", _dark: "#181818"}
                },
                headerText: {
                    value: {base: "#313140", _dark: "#181818"}
                },
                headerBorder: {
                    value: {base: "#daa184", _dark: "#181818"}
                },
                gameCardText: {
                    value: {base: "#ffffff", _dark: "#181818"}
                },
                gameCardBg: {
                    value: {base: "colors.primary.500", _dark: "#181818"}
                },
                gameCardBorder: {
                    value: {base: "colors.primary.600", _dark: "#181818"}
                },
                primary: {
                    value: {base: "#daa184", _dark: "#181818"}
                }
            }
        }
    }
})