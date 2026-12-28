import { getResolvedLanguage } from "../i18n/i18n"

const shortFormatters = new Map<string, Intl.DateTimeFormat>()
const fullFormatters = new Map<string, Intl.DateTimeFormat>()

function getShortFormatter(language: string): Intl.DateTimeFormat {
    let formatter = shortFormatters.get(language)

    if (!formatter) {
        formatter = new Intl.DateTimeFormat(language, {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
        })

        shortFormatters.set(language, formatter)
    }

    return formatter
}

function getFullFormatter(language: string): Intl.DateTimeFormat {
    let formatter = fullFormatters.get(language)

    if (!formatter) {
        formatter = new Intl.DateTimeFormat(language, {
            dateStyle: 'medium',
            timeStyle: 'short'
        })

        fullFormatters.set(language, formatter)
    }

    return formatter
}

export function formatAddedDate(addedOn: number): string {
    if (!addedOn || addedOn <= 0) {
        return ''
    }

    return getShortFormatter(getResolvedLanguage()).format(
        new Date(addedOn * 1000)
    )
}

export function formatAddedDateFull(addedOn: number): string {
    if (!addedOn || addedOn <= 0) {
        return ''
    }

    return getFullFormatter(getResolvedLanguage()).format(
        new Date(addedOn * 1000)
    )
}

// `timestamp` is a JavaScript timestamp in milliseconds, not a qBittorrent
// epoch in seconds.
export function formatTimestamp(timestamp: number): string {
    if (!timestamp || timestamp <= 0) {
        return ''
    }

    return getFullFormatter(getResolvedLanguage()).format(new Date(timestamp))
}