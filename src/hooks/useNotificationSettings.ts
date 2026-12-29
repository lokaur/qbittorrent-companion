import { useEffect, useState } from 'react'
import { browserApi } from '../api/browserApi'
import { isExtension } from '../helpers/extensionHelper'
import { hasNotificationPermission } from '../helpers/permissionHelper'
import {
    getNotificationSettings,
    setNotificationSettings
} from '../storage/notificationStore'
import type { NotificationSettings } from '../models/NotificationSettings'
import type { NotificationHealth } from '../storage/notificationStore'
import { t } from '../i18n/i18n'

export type NotificationSettingsController = {
    settings: NotificationSettings
    error: string | null
    status: string | null
    health: NotificationHealth | null
    enable: (intervalMinutes: number) => Promise<void>
    disable: () => Promise<void>
    changeInterval: (intervalMinutes: number) => Promise<void>
    test: () => Promise<boolean>
}

export function useNotificationSettings(): NotificationSettingsController {
    const [settings, setSettings] = useState<NotificationSettings>({
        enabled: false,
        intervalMinutes: 5
    })
    const [error, setError] = useState<string | null>(null)
    const [status, setStatus] = useState<string | null>(null)
    const [health, setHealth] = useState<NotificationHealth | null>(null)

    function requestHealth(): void {
        if (!isExtension) {
            return
        }

        browserApi.runtime
            .sendMessage({ type: 'notification-health' })
            .then(response => {
                setHealth(response as NotificationHealth)
            })
            .catch(() => {
                // the background worker is not reachable, diagnostics are optional
            })
    }

    useEffect(() => {
        getNotificationSettings()
            .then(setSettings)
            .catch(() => {
                // keep the defaults
            })

        requestHealth()
    }, [])

    async function update(next: NotificationSettings): Promise<void> {
        await setNotificationSettings(next)
        setSettings(next)
    }

    async function enable(intervalMinutes: number): Promise<void> {
        setError(null)

        if (isExtension && !await hasNotificationPermission()) {
            setError(t('notifications_permission_denied'))
            return
        }

        await update({
            enabled: true,
            intervalMinutes
        })

        requestHealth()
    }

    async function disable(): Promise<void> {
        setError(null)

        await update({
            enabled: false,
            intervalMinutes: settings.intervalMinutes
        })

        requestHealth()
    }

    async function changeInterval(intervalMinutes: number): Promise<void> {
        await update({
            enabled: settings.enabled,
            intervalMinutes
        })

        requestHealth()
    }

    async function test(): Promise<boolean> {
        setError(null)
        setStatus(null)

        if (!isExtension) {
            return false
        }

        try {
            const response = await browserApi.runtime.sendMessage({
                type: 'test-notification'
            }) as { ok?: boolean; error?: string; pending?: number } | undefined

            if (!response) {
                setError(t('notifications_test_failed'))
                return false
            }

            if (!response.ok) {
                setError(
                    response.error
                        ? t('notifications_test_error', { error: response.error })
                        : t('notifications_permission_denied')
                )

                return false
            }

            setStatus(
                response.pending
                    ? t('notifications_test_pending', { count: response.pending })
                    : t('notifications_test_sent')
            )

            requestHealth()

            return true
        } catch (error) {
            const message = error instanceof Error ? error.message : String(error)

            console.error(
                '[qBittorrent Companion]: test notification request failed',
                message
            )

            setError(t('notifications_test_failed'))

            return false
        }
    }

    return {
        settings,
        error,
        status,
        health,
        enable,
        disable,
        changeInterval,
        test
    }
}
