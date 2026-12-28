export const ru: Record<string, string | string[]> = {
    loading: 'Загрузка...',
    close: 'Закрыть',
    cancel: 'Отмена',

    settings: 'Настройки',
    settings_subtitle: 'Управление серверами, папками загрузки и языком',

    servers: 'Серверы',
    servers_subtitle: 'Управление вашими серверами',
    add_server: 'Добавить сервер',
    add_server_subtitle: 'Добавить сервер qBittorrent',
    active: 'Активен',
    delete_server: 'Удалить сервер',
    no_servers: 'Серверы не добавлены',

    favorite_locations: 'Избранные папки',
    favorite_locations_subtitle: 'Быстрый выбор папки для загрузки',
    add_location: 'Добавить папку',
    add_location_subtitle: 'Добавить избранную папку для загрузки',
    no_locations: 'Избранных папок пока нет',
    delete_location: 'Удалить папку',

    language: 'Язык',
    language_subtitle: 'Выберите язык интерфейса расширения',
    language_system: 'Как в системе',
    language_en: 'English',
    language_ru: 'Русский',
    language_es: 'Español',
    language_hi: 'Хинди',

    notifications: 'Уведомления',
    notifications_subtitle: 'Сообщать о завершении загрузки',
    notifications_enabled: 'Уведомлять о завершении загрузки',
    notifications_interval: 'Проверять каждые',
    interval_minutes: [
        '{count} минуту',
        '{count} минуты',
        '{count} минут'
    ],
    notifications_test: 'Тестовое уведомление',
    notifications_permission_denied: 'Уведомления для этого расширения заблокированы. Разрешите их в настройках уведомлений браузера и попробуйте снова',
    notifications_hint: 'Серверы опрашиваются каждые {interval}. Настройки системы всё равно могут скрывать эти уведомления.',
    notifications_test_sent: 'Уведомление отправлено. Если оно не появилось, проверьте настройки уведомлений браузера и системы',
    notifications_test_pending: 'Браузер принял уведомление ({count} в очереди). Если оно не появилось, проверьте настройки уведомлений браузера и системы',
    notifications_test_failed: 'Тестовое уведомление не отправлено. Точную ошибку видно в консоли service worker расширения',
    notifications_test_error: 'Тестовое уведомление не отправлено: {error}',
    notifications_diagnostics: 'API уведомлений: {api}. Разрешение: {level}',
    notifications_alarm: 'Фоновая проверка: {state}',
    notifications_alarm_active: 'активна, каждые {interval}',
    notifications_alarm_inactive: 'не запланирована',
    notifications_last_check: 'Последняя проверка: {time}',
    notifications_check_summary: 'проверено серверов: {servers}, завершено торрентов: {completions}, уведомлений: {sent}',
    notifications_send_error: 'Не удалось отправить уведомление: {error}',
    notification_finished_title: 'Загрузка завершена',
    notification_finished_multiple_title: [
        'Завершена {count} загрузка',
        'Завершено {count} загрузки',
        'Завершено {count} загрузок'
    ],
    notification_test_title: 'qBittorrent Companion',
    notification_test_message: 'Уведомления работают: сообщим, когда торрент завершится.',

    name: 'Название',
    server_name_placeholder: 'Название сервера',
    url: 'URL',
    username: 'Имя пользователя',
    password: 'Пароль',
    show_password: 'Показать пароль',
    connecting: 'Подключение...',
    access_denied: 'Нет доступа к серверу {url}',
    failed_to_connect: 'Не удалось подключиться',

    path: 'Путь',
    location_name_placeholder: 'Фильмы',
    location_path_placeholder: '/Public/movies',
    adding: 'Добавление...',

    add_torrent: 'Добавить торрент',
    add_torrent_subtitle: 'Добавить файл торрента или magnet-ссылку',
    server: 'Сервер',
    magnet_link: 'Magnet-ссылка',
    torrent_file: 'Файл торрента',
    magnet_placeholder: 'Вставьте magnet-ссылку или ссылку на .torrent файл...',
    choose_torrent_file: 'Выберите файл торрента',
    download_location: 'Папка для загрузки',
    default_location: 'Стандартная папка qBittorrent',
    custom_path: 'Свой путь...',
    custom_path_label: 'Свой путь',
    custom_path_placeholder: '/Public/Downloads',
    save_as_favorite: 'Сохранить как избранную папку для загрузки',
    location_name: 'Название папки',
    adding_torrent: 'Добавление торрента...',

    server_not_selected: 'Сервер не выбран',
    enter_torrent_link: 'Введите magnet-ссылку или ссылку на .torrent файл',
    unsupported_torrent_drop: 'Перетащите magnet-ссылку, ссылку на .torrent или файл .torrent',
    select_torrent_file: 'Выберите файл торрента',
    enter_download_path: 'Укажите путь для загрузки',
    enter_location_name: 'Укажите название папки',
    failed_to_add_torrent: 'Не удалось добавить торрент',

    error_with_message: 'Ошибка: {message}',
    no_torrents: 'Торренты не найдены',
    search_placeholder: 'Поиск торрентов...',
    clear_input: 'Очистить',

    delete: 'Удалить',
    deleting: 'Удаление...',
    delete_torrents_title: [
        'Удалить торрент?',
        'Удалить {count} торрента?',
        'Удалить {count} торрентов?'
    ],
    delete_torrents_description: [
        'Выбранный торрент будет удалён из qBittorrent',
        'Выбранные торренты будут удалены из qBittorrent'
    ],
    delete_files: 'Удалить файлы и данные торрента',
    failed_to_delete: 'Не удалось удалить торрент',

    filter_all: 'Все',
    filter_downloading: 'Загрузка',
    filter_seeding: 'Раздача',
    filter_stopped: 'Остановленные',
    filter_active: 'Активные',
    filter_checking: 'Проверка',
    filter_errored: 'Ошибки',

    selected_count: [
        '{count} выбран',
        '{count} выбрано',
        '{count} выбрано'
    ],
    clear_selected: 'Снять выбор',

    toggle_speed: 'Переключить альтернативный режим скорости',

    column_name: 'Название',
    column_added: 'Добавлено',
    column_size: 'Размер',
    column_progress: 'Прогресс',
    column_download: 'Загрузка',
    column_upload: 'Раздача',
    resize_column: 'Перетащите, чтобы изменить ширину колонки',
    sort_by_column: 'Сортировать по «{column}»',

    status_upload_speed: 'Скорость отдачи',
    status_download_speed: 'Скорость загрузки',
    status_connection_connected: 'Подключено',
    status_connection_firewalled: 'Заблокировано firewall',
    status_connection_disconnected: 'Отключено',
    free_space: 'Свободно: {size}',
    status_free_space_unknown: 'Свободное место: неизвестно',
    status_free_space_hint: 'Свободное место на пути загрузки по умолчанию',

    start: 'Запустить',
    stop: 'Остановить',

    theme_label: 'Тема: {theme}',
    theme_system: 'Системная',
    theme_light: 'Светлая',
    theme_dark: 'Тёмная',

    csrf_warning: 'Отключите защиту CSRF в веб-интерфейсе qBittorrent:',
    csrf_warning_path: 'Настройки → Web UI → Безопасность',
    csrf_warning_option: 'Отключите «Включить защиту от межсайтовых запросов (CSRF)»',

    add_to_qbittorrent: 'Добавить в qBittorrent',

    no_server_selected: 'Сервер не выбран',
    no_active_server: 'Активный сервер не выбран'
}
