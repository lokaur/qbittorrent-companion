import { FiBell } from 'react-icons/fi'
import { FcExpand } from 'react-icons/fc'
import { isExtension } from '../../helpers/extensionHelper'
import { formatTimestamp } from '../../helpers/dateHelper'
import { useNotificationSettings } from '../../hooks/useNotificationSettings'
import { NOTIFICATION_INTERVALS } from '../../storage/notificationStore'
import { t } from '../../i18n/i18n'

export function NotificationSettingsSection() {
    const {
        settings,
        error,
        status,
        health,
        enable,
        disable,
        changeInterval,
        test
    } = useNotificationSettings()

    if (!isExtension) {
        return null
    }

    return (
        <section className="settings-section">
            <div className="settings-section-header">
                <div>
                    <h3>{t('notifications')}</h3>
                    <p>
                        {t('notifications_subtitle')}
                    </p>
                </div>

                <button
                    className="secondary-button"
                    disabled={!settings.enabled}
                    onClick={() => test()}
                >
                    <FiBell size={16} />
                    <span>{t('notifications_test')}</span>
                </button>
            </div>

            <div className="notification-settings">
                <div className="checkbox-field">
                    <input
                        id="notifications-enabled"
                        type="checkbox"
                        checked={settings.enabled}
                        onChange={event => {
                            if (event.target.checked) {
                                enable(settings.intervalMinutes)
                            } else {
                                disable()
                            }
                        }}
                    />
                    <label htmlFor="notifications-enabled">
                        {t('notifications_enabled')}
                    </label>
                </div>

                {settings.enabled && (
                    <div className="form-field">
                        <span>{t('notifications_interval')}</span>

                        <div className="select-wrapper">
                            <select
                                value={settings.intervalMinutes}
                                onChange={event =>
                                    changeInterval(Number(event.target.value))
                                }
                            >
                                {NOTIFICATION_INTERVALS.map(interval => (
                                    <option
                                        key={interval}
                                        value={interval}
                                    >
                                        {t('interval_minutes', { count: interval })}
                                    </option>
                                ))}
                            </select>

                            <span className="select-arrow">
                                <FcExpand />
                            </span>
                        </div>
                    </div>
                )}

                <p className="notifications-hint">
                    {t(
                        'notifications_hint',
                        {
                            interval: t(
                                'interval_minutes',
                                { count: settings.intervalMinutes }
                            )
                        }
                    )}
                </p>

                {health && (
                    <p className="notifications-diagnostic">
                        {t(
                            'notifications_diagnostics',
                            {
                                api: health.permission.api ? 'available' : 'missing',
                                level: health.permission.level
                            }
                        )}
                        {' · '}
                        {t(
                            'notifications_alarm',
                            {
                                state: health.alarmActive
                                    ? t('notifications_alarm_active', {
                                        interval: t(
                                            'interval_minutes',
                                            { count: health.intervalMinutes }
                                        )
                                    })
                                    : t('notifications_alarm_inactive')
                            }
                        )}
                    </p>
                )}

                {health?.lastCheck?.lastCheckAt && (
                    <p className="notifications-diagnostic">
                        {t(
                            'notifications_last_check',
                            { time: formatTimestamp(health.lastCheck.lastCheckAt) }
                        )}
                        {' · '}
                        {t(
                            'notifications_check_summary',
                            {
                                servers: health.lastCheck.serversChecked,
                                completions: health.lastCheck.completionsFound,
                                sent: health.lastCheck.notificationsSent
                            }
                        )}
                    </p>
                )}

                {health?.lastCheck?.notificationError && (
                    <div className="notifications-status notifications-status-error">
                        {t(
                            'notifications_send_error',
                            { error: health.lastCheck.notificationError }
                        )}
                    </div>
                )}

                {status && (
                    <div className="notifications-status">
                        {status}
                    </div>
                )}

                {error && (
                    <div className="form-error">
                        {error}
                    </div>
                )}
            </div>
        </section>
    )
}
