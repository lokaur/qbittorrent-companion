import { browserApi, isFirefox } from '../api/browserApi'
import { QBittorrentClient } from '../api/QBittorrentClient'
import type { QBittorrentServer } from '../models/QBittorrentServer'
import type { TorrentInfo } from '../api/types'
import { getServers } from '../storage/serverStore'
import {
    getCompletionDiagnostics,
    getCompletionSnapshots,
    getNotificationSettings,
    saveCompletionDiagnostics,
    saveCompletionSnapshots,
    type ServerSnapshot
} from '../storage/notificationStore'
import { collectCompletions } from '../helpers/completionHelper'
import { hasNotificationPermission } from '../helpers/permissionHelper'
import { getLanguage } from '../storage/languageStore'
import { detectSystemLanguage, resolveLanguage, translate } from '../i18n/i18n'
import { notificationIconCandidates } from '../helpers/notificationIcon'

export const COMPLETION_ALARM = 'torrent-completion-check'

const REQUEST_TIMEOUT_MS = 15_000
const MAX_LISTED_NAMES = 3
const MAX_NOTIFICATIONS_PER_CHECK = 8

interface CompletionEvent {
    serverId: string
    serverName: string
    name: string
}

let checkInFlight = false

async function translateKey(
    key: string,
    vars?: Record<string, string | number>
): Promise<string> {
    const [language, systemLanguage] = await Promise.all([
        getLanguage(),
        detectSystemLanguage()
    ])

    return translate(
        resolveLanguage(language, systemLanguage),
        key,
        vars
    )
}

async function fetchTorrents(server: QBittorrentServer): Promise<TorrentInfo[]> {
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS)

    try {
        return await new QBittorrentClient(server).getTorrents(controller.signal)
    } finally {
        clearTimeout(timer)
    }
}

interface NotificationPayload {
    id: string
    title: string
    message: string
    contextMessage?: string
}

async function createNotification(payload: NotificationPayload): Promise<void> {
    if (!browserApi.notifications) {
        throw new Error('the notifications API is unavailable in this browser')
    }

    // Firefox only understands type, title, message and iconUrl.
    const baseOptions = {
        type: 'basic' as const,
        title: payload.title,
        message: payload.message
    }

    const extraOptions = isFirefox
        ? {}
        : {
            contextMessage: payload.contextMessage,
            priority: 1
        }

    const failures: string[] = []

    for (const iconUrl of await notificationIconCandidates()) {
        try {
            await browserApi.notifications.create(
                payload.id,
                { ...baseOptions, ...extraOptions, iconUrl }
            )

            return
        } catch (error) {
            const message = error instanceof Error ? error.message : String(error)

            failures.push(`icon ${iconUrl}: ${message}`)
        }
    }

    throw new Error(`notifications.create failed (${failures.join(' | ')})`)
}

interface NotificationSendResult {
    sent: number
    error: string | null
}

async function notifyCompletions(events: CompletionEvent[]): Promise<NotificationSendResult> {
    if (events.length === 0) {
        return { sent: 0, error: null }
    }

    if (!browserApi.notifications) {
        console.warn(
            '[qBittorrent Companion]: the notifications API is unavailable'
        )

        return { sent: 0, error: 'the notifications API is unavailable' }
    }

    const byServer = new Map<string, CompletionEvent[]>()

    for (const event of events) {
        const group = byServer.get(event.serverId) ?? []
        group.push(event)
        byServer.set(event.serverId, group)
    }

    let sent = 0
    let firstError: string | null = null

    for (const group of byServer.values()) {
        if (sent >= MAX_NOTIFICATIONS_PER_CHECK) {
            break
        }

        let title: string
        let message: string

        if (group.length === 1) {
            title = await translateKey('notification_finished_title')
            message = group[0].name
        } else {
            const names = group
                .slice(0, MAX_LISTED_NAMES)
                .map(event => event.name)
                .join(', ')

            title = await translateKey(
                'notification_finished_multiple_title',
                { count: group.length }
            )
            message = group.length > MAX_LISTED_NAMES
                ? `${names} …`
                : names
        }

        try {
            await createNotification({
                id: `qbt-done-${group[0].serverId}-${Date.now()}`,
                title,
                message,
                contextMessage: group[0].serverName
            })

            sent += 1
        } catch (error) {
            const messageText = error instanceof Error
                ? error.message
                : String(error)

            firstError = firstError ?? messageText

            console.error(
                '[qBittorrent Companion]: failed to send a completion notification',
                error
            )
        }
    }

    return { sent, error: firstError }
}

export async function refreshCompletionAlarm(): Promise<void> {
    if (!browserApi.alarms) {
        console.warn(
            '[qBittorrent Companion]: the alarms API is unavailable, '
            + 'completion notifications cannot be scheduled'
        )

        return
    }

    const settings = await getNotificationSettings()

    if (!settings.enabled) {
        await browserApi.alarms.clear(COMPLETION_ALARM)
        return
    }

    await browserApi.alarms.create(COMPLETION_ALARM, {
        delayInMinutes: 1,
        periodInMinutes: settings.intervalMinutes
    })
}

export async function runCompletionCheck(): Promise<void> {
    if (checkInFlight) {
        return
    }

    checkInFlight = true

    const diagnostics = await getCompletionDiagnostics()
    diagnostics.lastCheckAt = Date.now()
    diagnostics.serversChecked = 0
    diagnostics.serversFailed = 0
    diagnostics.completionsFound = 0
    diagnostics.notificationsSent = 0
    diagnostics.notificationError = null
    diagnostics.permissionGranted = true

    try {
        const settings = await getNotificationSettings()

        if (!settings.enabled) {
            return
        }

        const servers = await getServers()

        if (servers.length === 0) {
            return
        }

        const permissionGranted = await hasNotificationPermission()
        const previousSnapshots = await getCompletionSnapshots()
        const nextSnapshots: Record<string, ServerSnapshot> = {}
        const events: CompletionEvent[] = []
        let failedServers = 0

        for (const server of servers) {
            const previous = previousSnapshots[server.id]

            let torrents: TorrentInfo[]

            try {
                torrents = await fetchTorrents(server)
            } catch (error) {
                failedServers += 1

                console.warn(
                    `[qBittorrent Companion]: completion check failed for ${server.url}`,
                    error
                )

                nextSnapshots[server.id] = previous ?? {
                    initialized: false,
                    updatedAt: 0,
                    torrents: {}
                }

                continue
            }

            const { snapshot, completions } = collectCompletions(previous, torrents)
            nextSnapshots[server.id] = snapshot

            if (permissionGranted) {
                for (const name of completions) {
                    events.push({
                        serverId: server.id,
                        serverName: server.name,
                        name
                    })
                }
            }
        }

        await saveCompletionSnapshots(nextSnapshots)

        const result = await notifyCompletions(events)

        diagnostics.serversChecked = servers.length
        diagnostics.serversFailed = failedServers
        diagnostics.completionsFound = events.length
        diagnostics.notificationsSent = result.sent
        diagnostics.notificationError = result.error
        diagnostics.permissionGranted = permissionGranted
    } finally {
        await saveCompletionDiagnostics(diagnostics)
        checkInFlight = false
    }
}

export async function sendTestNotification(): Promise<{
    ok: boolean
    error?: string
    pending?: number
}> {
    if (!browserApi.notifications) {
        console.warn(
            '[qBittorrent Companion]: the notifications API is unavailable'
        )

        return { ok: false, error: 'notifications API unavailable' }
    }

    if (!await hasNotificationPermission()) {
        return { ok: false, error: 'permission denied' }
    }

    try {
        await createNotification({
            id: `qbt-test-${Date.now()}`,
            title: await translateKey('notification_test_title'),
            message: await translateKey('notification_test_message')
        })

        // `getAll` reports notifications Chrome/Firefox accepted, even when the
        // operating system never drew one, which separates an API failure from
        // a suppressed system notification.
        let pending = 0

        try {
            pending = Object.keys(await browserApi.notifications.getAll()).length
        } catch {
            // not essential to the test result
        }

        console.log(
            '[qBittorrent Companion]: test notification created, '
            + `${pending} notification(s) registered`
        )

        return { ok: true, pending }
    } catch (error) {
        const message = error instanceof Error ? error.message : String(error)

        console.error(
            '[qBittorrent Companion]: notifications.create failed',
            message
        )

        return { ok: false, error: message }
    }
}