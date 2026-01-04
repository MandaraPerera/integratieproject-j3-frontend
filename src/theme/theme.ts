import {createSystem, defaultConfig} from "@chakra-ui/react";

export const system = createSystem(defaultConfig, {
    globalCss: {
        "html": {
            background: "hsl(50, 94%, 94%)",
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
                yellow: {
                    100: {value: "hsl(50, 94%, 94%)"},
                    200: {value: "hsl(50, 90%, 88%)"},
                    300: {value: "hsl(50, 80%, 85%)"},
                    400: {value: "hsl(50, 75%, 82%)"},
                    500: {value: "hsl(50, 90%, 75%)"},
                    600: {value: "hsl(50, 100%, 60%)"}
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
                    lobbyCard: {value: "colors.yellow.200"},
                    textCard: {value: "colors.yellow.400"},
                    lobbyButton: {value: "colors.purple.500"},
                    lobbyCardOuter: {value: "colors.purple.500"},
                    lobbyCardInner: {value: "colors.white"},
                    lobbyPlayerType: {value: "colors.purple.500"},
                    lobbyDetailsButton: {value: "colors.gray.100"},
                    friendCard: {value: "colors.yellow.400"},
                    profileCard: {value: "colors.yellow.200"},
                    profileEditCard: {value: "colors.yellow.100"},
                    profileButton: {value: "colors.purple.500"},
                },
                text: {
                    default: {value: "colors.gray.800"},
                    navbar: {value: "colors.gray.800"},
                    textCard: {value: "colors.purple.600"},
                    lobbyCardPlayers: {value: "colors.orange.700"},
                    lobbyCard: {value: "colors.white"},
                },
                border: {
                    default: {value: "colors.gray.800"},
                    navbar: {value: "colors.orange.400"},
                    gameCard: {value: "colors.white"},
                    lobbyCard: {value: "colors.yellow.400"},
                    profileCard: {value: "colors.yellow.500"}
                },
                icon: {
                    emptyState: {value: "colors.purple.500"},
                    lobbyPlayer: {value: "colors.yellow.600"}
                }
            }
        }
    }
})