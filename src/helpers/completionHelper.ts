import type { TorrentInfo } from '../api/types'
import type { ServerSnapshot, TorrentCompletionState } from '../storage/notificationStore'

export function isCompleted(torrent: TorrentInfo): boolean {
    if (!Number.isFinite(torrent.progress)) {
        return false
    }

    return torrent.progress >= 1
        || (torrent.completion_on > 0 && torrent.progress >= 0.999)
}

export function collectCompletions(
    previous: ServerSnapshot | undefined,
    torrents: TorrentInfo[]
): { snapshot: ServerSnapshot, completions: string[] } {
    const current: Record<string, TorrentCompletionState> = {}
    const completions: string[] = []

    for (const torrent of torrents) {
        const completed = isCompleted(torrent)
        const completionOn = Number(torrent.completion_on) || 0

        current[torrent.hash] = { completed, completionOn }

        // the first snapshot of a server is only used as a baseline,
        // so torrents completed before the feature was enabled stay silent
        if (!previous?.initialized) {
            continue
        }

        const before = previous.torrents[torrent.hash]

        if (before == null) {
            if (completed) {
                completions.push(torrent.name)
            }
        } else if (!before.completed && completed) {
            completions.push(torrent.name)
        } else if (before.completed && completed && completionOn > before.completionOn) {
            completions.push(torrent.name)
        }
    }

    return {
        snapshot: {
            initialized: true,
            updatedAt: Date.now(),
            torrents: current
        },
        completions
    }
}