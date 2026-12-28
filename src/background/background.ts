import { browserApi } from "../api/browserApi"
import { getLanguage } from "../storage/languageStore"
import {
    detectSystemLanguage,
    resolveLanguage,
    translate
} from "../i18n/i18n"
import { isTorrentLink } from "../helpers/torrentLinkHelper"
import {
    COMPLETION_ALARM,
    refreshCompletionAlarm,
    runCompletionCheck,
    sendTestNotification
} from "./completionWatcher"
import {
    getCompletionDiagnostics,
    getNotificationSettings
} from "../storage/notificationStore"
import { getNotificationDiagnostics } from "../helpers/permissionHelper"

const ADD_MAGNET = 'add-magnet'

async function getMenuTitle(): Promise<string> {
    const [language, systemLanguage] = await Promise.all([
        getLanguage(),
        detectSystemLanguage()
    ])

    return translate(
        resolveLanguage(language, systemLanguage),
        'add_to_qbittorrent'
    )
}

async function updateMenuTitle(): Promise<void> {
    const title = await getMenuTitle()

    try {
        await browserApi.contextMenus.update(ADD_MAGNET, { title })
    } catch {
        // the menu item has not been created yet
    }
}

browserApi.runtime.onInstalled.addListener(async () => {
    browserApi.contextMenus.create({
        id: ADD_MAGNET,
        title: await getMenuTitle(),
        contexts: ['link']
    })

    await refreshCompletionAlarm()
})

browserApi.runtime.onStartup.addListener(() => {
    // alarms are not guaranteed to survive browser restarts
    refreshCompletionAlarm()
})

browserApi.storage.local.onChanged.addListener(changes => {
    if ('language' in changes) {
        updateMenuTitle()
    }

    if ('notificationSettings' in changes) {
        refreshCompletionAlarm()
    }
})

if (browserApi.alarms) {
    browserApi.alarms.onAlarm.addListener((alarm) => {
        if (alarm.name === COMPLETION_ALARM) {
            runCompletionCheck()
        }
    })
}

if (browserApi.notifications) {
    browserApi.notifications.onClicked.addListener(async (notificationId) => {
        await browserApi.notifications.clear(notificationId)

        browserApi.tabs.create({
            url: browserApi.runtime.getURL('index.html')
        })
    })
}

browserApi.runtime.onMessage.addListener(
    async (message: unknown) => {
        const type = message != null && typeof message === 'object'
            ? (message as { type?: string }).type
            : undefined

        if (type === 'test-notification') {
            try {
                return await sendTestNotification()
            } catch (error) {
                console.error(
                    '[qBittorrent Companion]: test notification failed',
                    error
                )

                return {
                    ok: false,
                    error: error instanceof Error
                        ? error.message
                        : String(error)
                }
            }
        }

        if (type === 'notification-health') {
            const settings = await getNotificationSettings()
            const alarm = browserApi.alarms
                ? await browserApi.alarms.get(COMPLETION_ALARM)
                : null

            return {
                permission: await getNotificationDiagnostics(),
                alarmActive: alarm != null,
                intervalMinutes: settings.intervalMinutes,
                lastCheck: await getCompletionDiagnostics()
            }
        }

        return undefined
    }
)


browserApi.contextMenus.onClicked.addListener(
    async (info) => {
        if (info.menuItemId === ADD_MAGNET && info.linkUrl && isTorrentLink(info.linkUrl)) {
            const url = new URL(browserApi.runtime.getURL('add-torrent.html'))
            url.searchParams.set('source', info.linkUrl)
            browserApi.tabs.create({
                url: url.toString()
            })
        }
    }
)