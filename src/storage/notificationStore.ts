import { browserApi } from '../api/browserApi'
import type { NotificationSettings } from '../models/NotificationSettings'

const SETTINGS_KEY = 'notificationSettings'
const SNAPSHOTS_KEY = 'completionSnapshots'
const DIAGNOSTICS_KEY = 'completionDiagnostics'

export const NOTIFICATION_INTERVALS = [1, 2, 5, 10]

export interface TorrentCompletionState {
    completed: boolean
    completionOn: number
}

export interface ServerSnapshot {
    initialized: boolean
    updatedAt: number
    torrents: Record<string, TorrentCompletionState>
}

export async function getNotificationSettings(): Promise<NotificationSettings> {
    const result = await browserApi.storage.local.get(SETTINGS_KEY)
    const stored = result[SETTINGS_KEY] as Partial<NotificationSettings> | undefined

    const intervalMinutes = Number(stored?.intervalMinutes)

    return {
        enabled: stored?.enabled === true,
        intervalMinutes: NOTIFICATION_INTERVALS.includes(intervalMinutes)
            ? intervalMinutes
            : 5
    }
}

export async function setNotificationSettings(
    settings: NotificationSettings
): Promise<void> {
    await browserApi.storage.local.set({
        [SETTINGS_KEY]: settings
    })
}

export async function getCompletionSnapshots(): Promise<Record<string, ServerSnapshot>> {
    const result = await browserApi.storage.local.get(SNAPSHOTS_KEY)

    return (result[SNAPSHOTS_KEY] as Record<string, ServerSnapshot>) ?? {}
}

export async function saveCompletionSnapshots(
    snapshots: Record<string, ServerSnapshot>
): Promise<void> {
    await browserApi.storage.local.set({
        [SNAPSHOTS_KEY]: snapshots
    })
}

export async function clearCompletionSnapshots(): Promise<void> {
    await browserApi.storage.local.remove(SNAPSHOTS_KEY)
}

export interface CompletionDiagnostics {
    lastCheckAt: number | null
    serversChecked: number
    serversFailed: number
    completionsFound: number
    notificationsSent: number
    notificationError: string | null
    permissionGranted: boolean
}

export async function getCompletionDiagnostics(): Promise<CompletionDiagnostics> {
    const result = await browserApi.storage.local.get(DIAGNOSTICS_KEY)
    const stored = result[DIAGNOSTICS_KEY] as CompletionDiagnostics | undefined

    return {
        lastCheckAt: stored?.lastCheckAt ?? null,
        serversChecked: stored?.serversChecked ?? 0,
        serversFailed: stored?.serversFailed ?? 0,
        completionsFound: stored?.completionsFound ?? 0,
        notificationsSent: stored?.notificationsSent ?? 0,
        notificationError: stored?.notificationError ?? null,
        permissionGranted: stored?.permissionGranted ?? true
    }
}

export interface NotificationHealth {
    permission: { api: boolean; level: string }
    alarmActive: boolean
    intervalMinutes: number
    lastCheck: CompletionDiagnostics | null
}

export async function saveCompletionDiagnostics(
    diagnostics: CompletionDiagnostics
): Promise<void> {
    await browserApi.storage.local.set({
        [DIAGNOSTICS_KEY]: diagnostics
    })
}
