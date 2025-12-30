export type Game = {
    id: string
    name: string
    description: string
    minPlayers: number
    maxPlayers: number
    imageUrl: string
    url: string
    isActive: boolean
    totalPriceMinor: number
    totalPriceScale: number
    currencyCode: string
}