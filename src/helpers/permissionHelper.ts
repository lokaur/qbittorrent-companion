import { browserApi } from '../api/browserApi'

const NOTIFICATIONS_PERMISSION = 'notifications'

export interface NotificationDiagnostics {
    api: boolean
    level: string
}

// Chrome reports the system notification state of the extension through
// notifications.getPermissionLevel(); Firefox does not implement that method.
export async function getNotificationDiagnostics(): Promise<NotificationDiagnostics> {
    if (!browserApi.notifications) {
        return { api: false, level: 'unavailable' }
    }

    const notifications = browserApi.notifications as unknown as {
        getPermissionLevel?: () => unknown
    }

    if (typeof notifications.getPermissionLevel === 'function') {
        try {
            return { api: true, level: String(await notifications.getPermissionLevel()) }
        } catch {
            return { api: true, level: 'unknown' }
        }
    }

    return { api: true, level: 'not reported' }
}

// "notifications" is a required permission in both manifests, so it is granted
// at install time. Chrome additionally exposes the system-level notification
// state for the extension through notifications.getPermissionLevel().
export async function hasNotificationPermission(): Promise<boolean> {
    const notifications = browserApi.notifications as unknown as {
        getPermissionLevel?: () => unknown
    }

    if (typeof notifications.getPermissionLevel === 'function') {
        try {
            // Chrome 116+ returns a promise, older builds use a callback
            const level = await notifications.getPermissionLevel()

            return level === 'granted'
        } catch {
            // fall back to the generic permissions API
        }
    }

    try {
        return await browserApi.permissions.contains({
            permissions: [NOTIFICATIONS_PERMISSION]
        })
    } catch {
        // browsers that do not gate notifications behind a permission
        return true
    }
}
