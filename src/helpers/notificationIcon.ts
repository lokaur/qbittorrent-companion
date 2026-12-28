import { browserApi } from '../api/browserApi'

const ICON_FILE = 'icon128.png'

let embeddedIconUrl: string | null = null

/**
 * Chrome aborts `notifications.create` before drawing anything when an image
 * cannot be loaded ("Unable to download all specified images"), and Manifest V3
 * service workers are also reported to reject base64 data URLs. The candidates
 * are tried in order until one of them is accepted.
 */
export async function notificationIconCandidates(): Promise<string[]> {
    const candidates = [
        browserApi.runtime.getURL(ICON_FILE),
        ICON_FILE
    ]

    if (embeddedIconUrl === null) {
        try {
            const response = await fetch(candidates[0])

            if (response.ok) {
                const bytes = new Uint8Array(await response.arrayBuffer())
                let binary = ''

                for (const byte of bytes) {
                    binary += String.fromCharCode(byte)
                }

                embeddedIconUrl = `data:image/png;base64,${btoa(binary)}`
            }
        } catch (error) {
            console.warn(
                '[qBittorrent Companion]: could not embed the notification icon',
                error
            )
        }
    }

    if (embeddedIconUrl !== null) {
        candidates.push(embeddedIconUrl)
    }

    return candidates
}
