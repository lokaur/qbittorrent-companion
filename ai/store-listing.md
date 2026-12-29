# Store listing copy (version 1.5.0)

Limits: Chrome **summary** ≤ 132 characters, Firefox **summary** ≤ 250 characters.
Chrome Web Store → Dashboard → *Item details* → **Summary** / **Long description**.
Firefox Add-ons → edit add-on → **Summary** / **Description** (one entry per locale).

Store assets are in `store/`: `banner1.png` … `banner5.png` (1280×800, the five Chrome screenshots) and `promo-440x280.png` (24-bit RGB, no alpha, for the Chrome promo tile). `banner.png` / `banner.psd` are the sources.

The English summaries below are the manifest `description` too: both manifests use `"description": "__MSG_appDesc__"`, resolved from `src/locales/en/messages.json`, and the same mechanism gives Chrome Web Store its per-language descriptions (`_locales/` ships in every build).

---

## Localized manifest descriptions (`_locales`)

`src/locales/<locale>/messages.json` holds `appName` and `appDesc` for every interface language, and both manifests use `"default_locale": "en"` with `"description": "__MSG_appDesc__"`. Chrome Web Store shows these as the per-language listing summary once the uploaded ZIP contains `_locales/`; the store name stays the English brand name.

| Locale | appDesc (chars) |
| --- | --- |
| en | 121 |
| ru | 127 |
| es | 126 |
| hi | 124 |
| ro | 127 |
| fi | 130 |
| pt-BR | 129 |
| de | 131 |

`npm run check:i18n` verifies that every interface language has a locale folder and that no `appDesc` exceeds the 132-character limit. Note the folder is `pt-BR` (Chrome's locale code) even though the interface dictionary is `pt.ts`.

---

## Chrome Web Store — English

### Summary (121 chars)

Manage your qBittorrent servers from the browser: add magnet links, sort torrents, get notified when a download finishes.

### Long description

qBittorrent Companion connects your browser to your qBittorrent servers so you can manage downloads without opening the WebUI.

ADD TORRENTS WITHOUT LEAVING THE PAGE
* Right-click any magnet link and choose "Add to qBittorrent".
* Clicking a magnet link opens the "Add torrent" page with the link already filled in (Chrome 157+ handles magnet links automatically; on Chrome 146–156 start Chrome with --enable-features=ExtensionProtocolHandlers).
* Paste a .torrent URL or drag a .torrent file onto the page.
* Pick the server, the download folder and whether to start right away.

THE POPUP SHOWS EVERYTHING
* Name, size, progress, download and upload speed, and date added for every torrent.
* Sort the list by name, size, progress, speed or date added, ascending or descending — the order is remembered.
* Filter by status (all, downloading, seeding, stopped, active, checking, errored) and search by name.
* Start, pause and delete torrents, one at a time or in bulk.
* Several qBittorrent servers, saved download locations, free space on the download target, an alternative speed-limit toggle, and an automatic dark mode that follows your system theme.

DESKTOP NOTIFICATIONS WHEN A DOWNLOAD FINISHES
* Click the bell icon in the popup toolbar to open the notification settings.
* A background check runs every 1, 2, 5 or 10 minutes and alerts only when a torrent actually moves from "in progress" to "complete", so finished torrents never spam you.
* "Test notification" confirms the alert really appears, and the window shows the last check time and the server status.

8 INTERFACE LANGUAGES
English, Russian, Spanish, Hindi, Romanian, Finnish, Portuguese and German. Pick one in Settings, or leave "System default" and the extension follows your browser language.

BEFORE YOU START
1. The qBittorrent WebUI must be enabled (Options → Web UI).
2. CSRF protection must be disabled: Options → Web UI → Security → uncheck "Enable Cross-Site Request Forgery (CSRF) protection".
3. Chrome asks for access to your server address when you add the first server — allow it.

PRIVACY
No accounts, no ads, no analytics and nothing leaving your machine. Servers, language, sort order and download locations live only in your browser's local storage, and the extension talks only to your own qBittorrent WebUI.

IF SOMETHING DOES NOT WORK
* No alerts? Chrome keeps a per-extension notification switch at chrome://settings/content/notifications, and your operating system may also silence browser notifications.
* Torrents do not load? Re-check the CSRF setting and the WebUI port.

---

## Chrome Web Store — Русский

### Summary (127 симв.)

Управляйте qBittorrent из браузера: добавляйте magnet-ссылки, сортируйте торренты, получайте уведомления о завершении загрузок.

### Long description

qBittorrent Companion соединяет браузер с вашими серверами qBittorrent, чтобы управлять загрузками, не открывая WebUI.

ДОБАВЛЯЙТЕ ТОРРЕНТЫ, НЕ ПОКИДАЯ СТРАНИЦУ
* Правой кнопкой на magnet-ссылке → «Add to qBittorrent».
* Клик по magnet-ссылке открывает страницу «Add torrent» со уже вставленной ссылкой (Chrome 157+ обрабатывает magnet-ссылки сам; в Chrome 146–156 запускайте браузер с --enable-features=ExtensionProtocolHandlers).
* Вставьте ссылку на .torrent-файл или перетащите его на страницу.
* Выберите сервер, папку загрузки и сразу ли начинать.

ВСЁ В ПОПАПЕ
* Название, размер, прогресс, скорость загрузки и отдачи, дата добавления каждого торрента.
* Сортировка по имени, размеру, прогрессу, скорости или дате добавления — вверх или вниз; порядок сохраняется.
* Фильтры по состоянию (все, загружаются, сидируют, остановлены, активны, проверяются, с ошибкой) и поиск по названию.
* Запуск, пауза и удаление торрентов — по одному или сразу несколько.
* Несколько серверов qBittorrent, сохранённые папки загрузки, свободное место на диске, переключатель альтернативного ограничения скорости и автоматическая тёмная тема, которая следует системной.

УВЕДОМЛЕНИЯ О ЗАВЕРШЕНИИ ЗАГРУЗКИ
* Нажмите колокольчик в тулбаре попапа, чтобы открыть настройки уведомлений.
* Фоновая проверка работает каждые 1, 2, 5 или 10 минут и уведомляет только когда торрент действительно перешёл из «в процессе» в «завершён», поэтому уже завершённые торренты не спамят.
* Кнопка «Test notification» проверяет, что уведомление действительно появляется; в окне видно время последней проверки и статус сервера.

8 ЯЗЫКОВ ИНТЕРФЕЙСА
Английский, русский, испанский, хинди, румынский, финский, португальский и немецкий. Выберите язык в настройках или оставьте «System default» — расширение возьмёт язык браузера.

ПЕРЕД НАЧАЛОМ
1. WebUI qBittorrent должен быть включён (Настройки → Web UI).
2. Отключите CSRF-защиту: Настройки → Web UI → Безопасность → снимите «Enable Cross-Site Request Forgery (CSRF) protection».
3. При добавлении первого сервера Chrome запросит доступ к его адресу — разрешите.

ПРИВАТНОСТЬ
Никаких аккаунтов, рекламы, аналитики и передачи данных. Серверы, язык, сортировка и папки хранятся только в локальном хранилище браузера, а расширение обращается лишь к вашему собственному WebUI qBittorrent.

ЕСЛИ ЧТО-ТО НЕ РАБОТАЕТ
* Нет уведомлений? В Chrome есть отдельный переключатель для каждого расширения: chrome://settings/content/notifications — проверьте его; ОС тоже может глушить уведомления браузера.
* Торренты не загружаются? Перепроверьте настройку CSRF и порт WebUI.

---

## Firefox Add-ons — English

### Summary (148 chars)

Manage qBittorrent servers from Firefox: add magnet links and .torrent files, sort torrents, and get desktop notifications when a download finishes.

### Description

qBittorrent Companion talks to the WebUI of your own qBittorrent servers, so you can control downloads straight from the browser.

* Add torrents from any page: right-click a magnet link → "Add to qBittorrent", or click a magnet link and Firefox opens the "Add torrent" page with the link pre-filled. .torrent URLs and drag-and-drop of .torrent files work on that page too.
* The popup lists name, size, progress, download and upload speed and date added for every torrent, with sorting (name, size, progress, speed, date added) and status filters (all, downloading, seeding, stopped, active, checking, errored) plus search.
* Start, pause and delete torrents, individually or in bulk.
* Multiple servers, saved download locations, free space on the download target, an alternative speed-limit toggle and automatic dark mode.
* Desktop notifications when a download completes. A background alarm checks the servers every 1, 2, 5 or 10 minutes and only notifies on the transition from "in progress" to "complete". The bell icon in the toolbar opens the notification settings, including a "Test notification" button.
* Interface languages: English, Russian, Spanish, Hindi, Romanian, Finnish, Portuguese and German — or "System default" to follow your browser language.

Requirements

* qBittorrent with the WebUI enabled.
* CSRF protection disabled: Options → Web UI → Security → uncheck "Enable Cross-Site Request Forgery (CSRF) protection".
* Firefox asks for permission to reach your server hosts when the add-on is installed — approve it.

Privacy

The add-on stores servers, language, sort order and download locations only in browser local storage. It has no content scripts, no tracking and no network access except to the qBittorrent WebUI you add yourself.

---

## Firefox Add-ons — Русский

### Summary (153 симв.)

Управляйте серверами qBittorrent из Firefox: добавляйте magnet-ссылки и .torrent-файлы, сортируйте торренты, получайте уведомления о завершении загрузок.

### Description

qBittorrent Companion работает с WebUI ваших собственных серверов qBittorrent, поэтому загрузками можно управлять прямо из браузера.

* Добавление торрентов с любой страницы: правой кнопкой на magnet-ссылке → «Add to qBittorrent», или клик по magnet-ссылке — Firefox откроет страницу «Add torrent» со уже вставленной ссылкой. Там же работают ссылки на .torrent-файлы и перетаскивание .torrent-файлов.
* В попапе: название, размер, прогресс, скорость загрузки и отдачи, дата добавления каждого торрента; сортировка (имя, размер, прогресс, скорость, дата добавления), фильтры по состоянию (все, загружаются, сидируют, остановлены, активны, проверяются, с ошибкой) и поиск.
* Запуск, пауза и удаление торрентов — по одному или сразу несколько.
* Несколько серверов, сохранённые папки загрузки, свободное место на диске, переключатель альтернативного ограничения скорости и автоматическая тёмная тема.
* Системные уведомления о завершении загрузки: фоновый alarm проверяет серверы каждые 1, 2, 5 или 10 минут и уведомляет только при переходе торрента из «в процессе» в «завершён». Колокольчик в тулбаре открывает настройки уведомлений, там же есть кнопка «Test notification».
* Языки интерфейса: английский, русский, испанский, хинди, румынский, финский, португальский, немецкий — или «System default», чтобы следовать языку браузера.

Требования

* qBittorrent с включённым WebUI.
* Отключённая CSRF-защита: Настройки → Web UI → Безопасность → снимите «Enable Cross-Site Request Forgery (CSRF) protection».
* При установке Firefox запросит разрешение на обращение к адресам ваших серверов — подтвердите его.

Приватность

Серверы, язык, сортировка и папки хранятся только в локальном хранилище браузера. Расширение не использует content scripts, ничего не отслеживает и обращается только к WebUI qBittorrent, который добавили вы сами.
