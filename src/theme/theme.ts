import {createSystem, defaultConfig} from "@chakra-ui/react";

export const system = createSystem(defaultConfig, {
    globalCss: {
        "body": {
            background: "hsl(35, 94%, 94%)",
            color: "hsl(240, 13%, 22%)"
        }
    },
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
                white: {
                    value: "hsl(0, 0%, 100%)"
                },
                purple: {
                    500: {value: "hsl(295, 25%, 48%)"},
                    600: {value: "hsl(295, 25%, 43%)"}
                },
                orange: {
                    400: {value: "hsl(20, 54%, 69%)"},
                    700: {value: "hsl(20, 49%, 48%)"}
                },
                peach: {
                    100: {value: "hsl(35, 94%, 94%)"},
                    200: {value: "hsl(35, 90%, 90%)"},
                    300: {value: "hsl(35, 80%, 88%)"},
                    400: {value: "hsl(35, 75%, 85%)"},
                },
                yellow: {
                    500: {value: "hsl(55, 100%, 60%)"}
                },
                gray: {
                    100: {value: "hsl(240, 10%, 90%)"},
                    800: {value: "hsl(240, 13%, 22%)"},
                }
            }
        },
        semanticTokens: {
            colors: {
                bg: {
                    header: {value: "colors.white"},
                    lobbyCard: {value: "colors.peach.200"},
                    textCard: {value: "colors.peach.400"},
                    lobbyButton: {value: "colors.purple.500"},
                    lobbyCardOuter: {value: "colors.purple.500"},
                    lobbyCardInner: {value: "colors.white"},
                    lobbyPlayerType: {value: "colors.purple.500"},
                    lobbyDetailsButton: {value: "colors.gray.100"},
                    friendCard: {value: "colors.peach.400"},
                },
                text: {
                    default: {value: "colors.gray.800"},
                    navbar: {value: "colors.gray.800"},
                    textCard: {value: "colors.purple.600"},
                    lobbyCardPlayers: {value: "colors.orange.700"},
                    lobbyCard: {value: "colors.white"},
                },
                border: {
                    navbar: {value: "colors.orange.400"},
                    gameCard: {value: "colors.white"},
                    lobbyCard: {value: "colors.peach.400"}
                },
                icon: {
                    emptyState: {value: "colors.purple.500"},
                    lobbyPlayer: {value: "colors.yellow.500"}
                }
            }
        }
    }
})