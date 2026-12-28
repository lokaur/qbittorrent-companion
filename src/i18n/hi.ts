export const hi: Record<string, string | string[]> = {
    loading: 'लोड हो रहा है...',
    close: 'बंद करें',
    cancel: 'रद्द करें',

    settings: 'सेटिंग्स',
    settings_subtitle: 'सर्वर, डाउनलोड स्थान और भाषा प्रबंधित करें',

    servers: 'सर्वर',
    servers_subtitle: 'अपने सर्वर प्रबंधित करें',
    add_server: 'सर्वर जोड़ें',
    add_server_subtitle: 'qBittorrent सर्वर जोड़ें',
    active: 'सक्रिय',
    delete_server: 'सर्वर हटाएँ',
    no_servers: 'कोई सर्वर नहीं जोड़ा गया',

    favorite_locations: 'पसंदीदा स्थान',
    favorite_locations_subtitle: 'तेज़ी से डाउनलोड स्थान चुनें',
    add_location: 'स्थान जोड़ें',
    add_location_subtitle: 'पसंदीदा डाउनलोड स्थान जोड़ें',
    no_locations: 'अभी कोई पसंदीदा स्थान नहीं है',
    delete_location: 'स्थान हटाएँ',

    language: 'भाषा',
    language_subtitle: 'इंटरफ़ेस की भाषा चुनें',
    language_system: 'सिस्टम की भाषा',
    language_en: 'English',
    language_ru: 'Русский',
    language_es: 'Español',
    language_hi: 'हिन्दी',

    notifications: 'सूचनाएँ',
    notifications_subtitle: 'डाउनलोड पूरा होने पर सूचना पाएँ',
    notifications_enabled: 'डाउनलोड पूरा होने पर सूचना दें',
    notifications_interval: 'जाँच हर',
    interval_minutes: [
        '{count} मिनट',
        '{count} मिनट'
    ],
    notifications_test: 'सूचना की जाँच करें',
    notifications_permission_denied: 'इस एक्सटेंशन के लिए सूचनाएँ ब्लॉक हैं। ब्राउज़र की सूचना सेटिंग्स में उन्हें अनुमति दें और फिर कोशिश करें',
    notifications_hint: 'सर्वरों की जाँच हर {interval} होती है। सिस्टम सेटिंग्स इन सूचनाओं को छिपा सकती हैं.',
    notifications_test_sent: 'सूचना भेज दी गई है। अगर वह नहीं दिखी, तो अपने ब्राउज़र और सिस्टम की नोटिफिकेशन सेटिंग्स जाँचें',
    notifications_test_pending: 'ब्राउज़र ने सूचना स्वीकार कर ली ({count} लंबित)। अगर वह नहीं दिखी, तो ब्राउज़र और सिस्टम की नोटिफिकेशन सेटिंग्स जाँचें',
    notifications_test_failed: 'टेस्ट सूचना नहीं भेजी गई। सटीक त्रुटि एक्सटेंशन के सर्विस वर्कर कंसोल में दिखेगी',
    notifications_test_error: 'टेस्ट सूचना नहीं भेजी गई: {error}',
    notifications_diagnostics: 'सूचना API: {api}. अनुमति: {level}',
    notifications_last_check: 'पिछली जाँच: {time}',
    notifications_check_summary: '{servers} सर्वर जाँचे गए, {completions} पूर्ण हुए, {sent} सूचनाएँ भेजी गईं',
    notifications_alarm: 'पृष्ठभूमि जाँच: {state}',
    notifications_alarm_active: 'सक्रिय, हर {interval}',
    notifications_alarm_inactive: 'निर्धारित नहीं',
    notifications_send_error: 'पूरा होने की सूचना भेजी नहीं जा सकी: {error}',
    notification_finished_title: 'डाउनलोड पूरा हुआ',
    notification_finished_multiple_title: [
        '{count} डाउनलोड पूरा हुआ',
        '{count} डाउनलोड पूरे हुए'
    ],
    notification_test_title: 'qBittorrent Companion',
    notification_test_message: 'सूचनाएँ काम करती हैं। टॉरेंट पूरा होने पर बताएँगे।',

    name: 'नाम',
    server_name_placeholder: 'सर्वर का नाम',
    url: 'URL',
    username: 'उपयोगकर्ता नाम',
    password: 'पासवर्ड',
    show_password: 'पासवर्ड दिखाएँ',
    connecting: 'कनेक्ट हो रहा है...',
    access_denied: 'सर्वर {url} तक पहुँच नहीं है',
    failed_to_connect: 'कनेक्ट नहीं हो सका',

    path: 'पथ',
    location_name_placeholder: 'फ़िल्में',
    location_path_placeholder: '/Public/movies',
    adding: 'जोड़ा जा रहा है...',

    add_torrent: 'टॉरेंट जोड़ें',
    add_torrent_subtitle: 'टॉरेंट फ़ाइल या मैग्नेट लिंक जोड़ें',
    server: 'सर्वर',
    magnet_link: 'मैग्नेट लिंक',
    torrent_file: 'टॉरेंट फ़ाइल',
    magnet_placeholder: 'यहाँ मैग्नेट लिंक या .टॉरेंट URL पेस्ट करें...',
    choose_torrent_file: 'टॉरेंट फ़ाइल चुनें',
    download_location: 'डाउनलोड स्थान',
    default_location: 'qBittorrent का तय स्थान',
    custom_path: 'अपना पथ...',
    custom_path_label: 'अपना पथ',
    custom_path_placeholder: '/Public/Downloads',
    save_as_favorite: 'पसंदीदा डाउनलोड स्थान के रूप में सहेजें',
    location_name: 'स्थान का नाम',
    adding_torrent: 'टॉरेंट जोड़ा जा रहा है...',

    server_not_selected: 'सर्वर चुना नहीं गया',
    enter_torrent_link: 'कृपया मैग्नेट लिंक या .टॉरेंट URL दर्ज करें',
    unsupported_torrent_drop: 'मैग्नेट लिंक, .टॉरेंट URL या .टॉरेंट फ़ाइल ड्रॉप करें',
    select_torrent_file: 'कृपया टॉरेंट फ़ाइल चुनें',
    enter_download_path: 'डाउनलोड पथ दर्ज करें',
    enter_location_name: 'स्थान का नाम दर्ज करें',
    failed_to_add_torrent: 'टॉरेंट जोड़ने में असमर्थ',

    error_with_message: 'त्रुटि: {message}',
    no_torrents: 'कोई टॉरेंट नहीं मिला',
    search_placeholder: 'टॉरेंट खोजें...',
    clear_input: 'साफ़ करें',

    delete: 'हटाएँ',
    deleting: 'हटाया जा रहा है...',
    delete_torrents_title: [
        'टॉरेंट हटाएँ?',
        '{count} टॉरेंट हटाएँ?'
    ],
    delete_torrents_description: [
        'चुना गया टॉरेंट qBittorrent से हटा दिया जाएगा',
        'चुने गए टॉरेंट qBittorrent से हटा दिए जाएँगे'
    ],
    delete_files: 'टॉरेंट फ़ाइलें और डेटा हटाएँ',
    failed_to_delete: 'टॉरेंट हटाने में असमर्थ',

    filter_all: 'सभी',
    filter_downloading: 'डाउनलोड हो रहे',
    filter_seeding: 'सीडिंग',
    filter_stopped: 'रुके हुए',
    filter_active: 'सक्रिय',
    filter_checking: 'जाँच हो रही है',
    filter_errored: 'त्रुटि वाली',

    selected_count: [
        '{count} चुना गया',
        '{count} चुने गए'
    ],
    clear_selected: 'चयन साफ़ करें',

    toggle_speed: 'वैकल्पिक गति मोड बदलें',

    column_name: 'नाम',
    column_added: 'जोड़ा गया',
    column_size: 'आकार',
    column_progress: 'प्रगति',
    column_download: 'डाउनलोड',
    column_upload: 'सीडिंग',
    resize_column: 'कॉलम की चौड़ाई बदलने के लिए खींचें',
    sort_by_column: '{column} के अनुसार क्रमबद्ध करें',

    status_upload_speed: 'अपलोड गति',
    status_download_speed: 'डाउनलोड गति',
    status_connection_connected: 'कनेक्ट',
    status_connection_firewalled: 'फायरवॉल बाधित',
    status_connection_disconnected: 'अनुपलब्ध',
    free_space: 'खाली जगह: {size}',
    status_free_space_unknown: 'खाली जगह: अज्ञात',
    status_free_space_hint: 'डिफ़ॉल्ट डाउनलोड पथ पर खाली जगह',

    start: 'शुरू करें',
    stop: 'रोकें',

    theme_label: 'थीम: {theme}',
    theme_system: 'सिस्टम',
    theme_light: 'लाइट',
    theme_dark: 'डार्क',

    csrf_warning: 'qBittorrent WebUI में CSRF सुरक्षा अक्षम करें:',
    csrf_warning_path: 'सेटिंग्स → Web UI → सुरक्षा',
    csrf_warning_option: '«Enable Cross-Site Request Forgery (CSRF)» अक्षम करें',

    add_to_qbittorrent: 'qBittorrent में जोड़ें',

    no_server_selected: 'कोई सर्वर नहीं चुना गया',
    no_active_server: 'कोई सक्रिय सर्वर नहीं चुना गया'
}
