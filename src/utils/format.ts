import type {Purchase} from "@/model";

export function formatTime(instant: string, now: number) {
    const date = new Date(instant)
    const hours = date.getHours().toString().padStart(2, '0')
    const minutes = date.getMinutes().toString().padStart(2, '0')

    return `${hours}:${minutes} (${formatTimeAgo(instant, now)})`
}

export function formatTimeAgo(instant: string, now: number) {
    const date = new Date(instant)

    const diff = now - date.getTime()
    const diffHours = Math.floor(diff / 1000 / 60 / 60)
    const diffMinutes = Math.floor(diff / 1000 / 60) - diffHours * 60
    const diffSeconds = Math.floor(diff / 1000) - diffHours * 3600 - diffMinutes * 60

    const formatHours = diffHours === 0 ? '' : `${diffHours}h `
    const formatMinutes = diffMinutes === 0 ? '' : `${diffMinutes}m `

    return `${formatHours}${formatMinutes}${diffSeconds}s ago`
}

export function formatPrice(purchase: Purchase, locale = "nl-BE") {
    const scale = purchase.totalPriceScale
    const amount = purchase.totalPriceMinor / Math.pow(10, scale)

    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: purchase.currencyCode,
        minimumFractionDigits: scale,
        maximumFractionDigits: scale
    }).format(amount)
}