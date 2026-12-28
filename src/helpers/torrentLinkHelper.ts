export function isMagnetLink(value: string): boolean {
    return value.trim().toLowerCase().startsWith('magnet:')
}

export function isTorrentUrl(value: string): boolean {
    try {
        const url = new URL(value.trim())

        return (
            (url.protocol === 'http:' || url.protocol === 'https:') &&
            url.pathname.toLowerCase().endsWith('.torrent')
        )
    } catch {
        return false
    }
}

export function isTorrentLink(value: string): boolean {
    return isMagnetLink(value) || isTorrentUrl(value)
}
