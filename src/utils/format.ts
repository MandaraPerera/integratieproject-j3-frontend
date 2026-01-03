import {type CountryType, type Game, type Purchase} from "@/model";
import type {GenderType} from "@/model/enum/gender.ts";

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

export function formatPrice(item: Purchase | Game, locale = "nl-BE") {
    const scale = item.totalPriceScale
    const amount = item.totalPriceMinor / Math.pow(10, scale)

    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: item.currencyCode,
        minimumFractionDigits: scale,
        maximumFractionDigits: scale
    }).format(amount)
}

export function formatDate(value: string, locale = undefined as string | undefined) {
    // value must match YYYY-MM-DD
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value)
    if (!match) return null

    const date = new Date(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])))
    if (!date) return value

    return new Intl.DateTimeFormat(locale, {
        year: 'numeric',
        month: 'long',
        day: '2-digit',
        timeZone: 'UTC'
    }).format(date)
}

export function formatCountry(country: CountryType): string {
    return country
        .split("_")
        .map(w => w.charAt(0) + w.slice(1).toLowerCase())
        .join(" ");
}

export function formatGender(gender: GenderType): string {
    return gender.charAt(0) + gender.slice(1).toLowerCase()
}

export function formatPercentage(a: number, b: number): string {
    const percentage = (b === 0 ? 0 : (a / b) * 100)
    return `${percentage.toFixed(1)}%`
}