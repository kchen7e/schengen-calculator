import { LanguagePreference } from '../services/SettingsService';

export interface LanguageStrings {
  // App Info
  appName: string;

  // Common UI Elements
  back: string;
  cancel: string;
  confirm: string;
  delete: string;
  save: string;
  settings: string;
  error: string;
  success: string;
  loading: string;
  unknown: string;

  // Main Screen
  schengenCalculator: string;
  status: string;
  activeTracking: string;
  inactive: string;
  daysUntilPeriodEnds: string;
  daysUsed: string;
  daysLeft: string;
  daysUsedInSchengen: string;
  daysRemaining: string;
  currentLocation: string;
  schengenEntries180Days: string;
  schengenExits180Days: string;
  tripStartDate: string;
  tracking: string;
  notTracking: string;
  notAvailable: string;
  activeSchengenTripInfo: string;
  schengenRuleInfo: string;
  monitoringSchengenBorderCrossings: string;
  entries: string;
  exits: string;
  startTracking: string;
  stopTracking: string;
  viewTripHistory: string;
  entryExitHistory: string;
  entry: string;
  exit: string;

  // Trip History Screen
  tripHistory: string;
  noTripHistoryYet: string;
  completeTripToSeeHistory: string;
  trip: string;
  days: string;
  from: string;
  to: string;
  schengenDays: string;
  countriesVisited: string;
  tapForDetails: string;
  swipeLeftToDelete: string;
  noTripsYet: string;
  active: string;
  started: string;
  ended: string;
  countries: string;
  viewFullDetails: string;

  // Trip Details Modal
  tripDetails: string;
  tripOverview: string;
  duration: string;
  startDate: string;
  endDate: string;
  totalEntries: string;
  entryExitLog: string;
  noEntryExitData: string;
  stillInCountry: string;
  statusActiveOngoing: string;
  totalExits: string;
  countryRecords: string;
  noCountryRecordsYet: string;
  current: string;

  // Settings Screen
  theme: string;
  language: string;
  auto: string;
  light: string;
  dark: string;
  followSystemTheme: string;
  alwaysUseLightTheme: string;
  alwaysUseDarkTheme: string;
  loadingSettings: string;

  // Alert Messages
  permissionRequired: string;
  locationPermissionRequired: string;
  trackingStarted: string;
  yourTripIsBeingTracked: string;
  failedToStartTracking: string;
  stopTrackingTitle: string;
  stopTrackingMessage: string;
  stop: string;
  trackingStopped: string;
  tripSavedToHistory: string;
  failedToStopTracking: string;
  dataMigrationCompleted: string;
  failedToMigrateData: string;
  trackingDataCleared: string;
  failedToClearData: string;
  tripDeleted: string;
  tripRemovedFromHistory: string;
  failedToDeleteTrip: string;
  failedToLoadSettings: string;
  failedToSaveThemePreference: string;
  failedToSaveLanguagePreference: string;

  // Development/Debug
  migrateTripsHistory: string;
  clearTrackingData: string;

  // Info Text
  appDescription: string;
  schengenRuleExplanation: string;

  // Country Names
  countryNames: Record<string, string>;
}

export function getCountryName(country: string, strings: LanguageStrings): string {
  return strings.countryNames[country] || country;
}

export const LANGUAGE_DATA: Record<LanguagePreference, LanguageStrings> = {
  en: {
    appName: 'Schengen Calculator',

    back: '← Back',
    cancel: 'Cancel',
    confirm: 'Confirm',
    delete: 'Delete',
    save: 'Save',
    settings: 'Settings',
    error: 'Error',
    success: 'Success',
    loading: 'Loading',
    unknown: 'Unknown',

    schengenCalculator: 'Schengen Calculator',
    status: 'Status',
    activeTracking: 'Active Tracking',
    inactive: 'Inactive',
    daysUntilPeriodEnds: 'Days until 180-day period ends',
    daysUsed: 'Days Used',
    daysLeft: 'Days Left',
    daysUsedInSchengen: 'Days Used in Schengen',
    daysRemaining: 'Days Remaining',
    currentLocation: 'Current Location',
    schengenEntries180Days: 'Schengen Entries (180 days)',
    schengenExits180Days: 'Schengen Exits (180 days)',
    tripStartDate: 'Trip Start Date',
    tracking: 'Tracking...',
    notTracking: 'Not tracking',
    notAvailable: 'N/A',
    activeSchengenTripInfo: 'Currently in an active Schengen trip. Days are calculated from all entries in the last 180 days.',
    schengenRuleInfo: 'Track your Schengen area visits and calculate remaining days within the 90/180 day rule.',
    monitoringSchengenBorderCrossings: 'Monitoring Schengen border crossings',
    entries: 'Entries',
    exits: 'Exits',
    startTracking: 'Start Tracking',
    stopTracking: 'Stop Tracking',
    viewTripHistory: 'View Trip History',
    entryExitHistory: 'Entry/Exit History',
    entry: 'Entry',
    exit: 'Exit',

    tripHistory: 'Trip History',
    noTripHistoryYet: 'No trip history yet',
    completeTripToSeeHistory: 'Complete a tracking session to see your trips here',
    trip: 'Trip',
    days: 'days',
    from: 'From',
    to: 'To',
    schengenDays: 'Schengen Days',
    countriesVisited: 'Countries Visited',
    tapForDetails: 'Tap for details',
    swipeLeftToDelete: 'Swipe left to reveal delete button',
    noTripsYet: 'No trips yet',
    active: 'Active',
    started: 'Started',
    ended: 'Ended',
    countries: 'Countries',
    viewFullDetails: 'View Full Details',

    tripDetails: 'Trip Details',
    tripOverview: 'Trip Overview',
    duration: 'Duration',
    startDate: 'Start Date',
    endDate: 'End Date',
    totalEntries: 'Total Entries',
    entryExitLog: 'Entry/Exit Log',
    noEntryExitData: 'No entry/exit data available',
    stillInCountry: 'Still in country',
    statusActiveOngoing: 'Status: 🟢 Active (Ongoing)',
    totalExits: 'Total Exits',
    countryRecords: 'Country Records',
    noCountryRecordsYet: 'No country records yet',
    current: 'Current',

    theme: 'Theme',
    language: 'Language',
    auto: 'Auto',
    light: 'Light',
    dark: 'Dark',
    followSystemTheme: 'Follow system theme',
    alwaysUseLightTheme: 'Always use light theme',
    alwaysUseDarkTheme: 'Always use dark theme',
    loadingSettings: 'Loading Settings...',

    permissionRequired: 'Permission Required',
    locationPermissionRequired: 'Location permission is required to track your trips.',
    trackingStarted: 'Tracking Started',
    yourTripIsBeingTracked: 'Your trip is now being tracked.',
    failedToStartTracking: 'Failed to start tracking. Please try again.',
    stopTrackingTitle: 'Stop Tracking',
    stopTrackingMessage: 'Are you sure you want to stop tracking this trip?',
    stop: 'Stop',
    trackingStopped: 'Tracking Stopped',
    tripSavedToHistory: 'Your trip has been saved to history.',
    failedToStopTracking: 'Failed to stop tracking. Please try again.',
    dataMigrationCompleted: 'Data migration completed successfully.',
    failedToMigrateData: 'Failed to migrate data. Please try again.',
    trackingDataCleared: 'Tracking data cleared.',
    failedToClearData: 'Failed to clear data.',
    tripDeleted: 'Trip Deleted',
    tripRemovedFromHistory: 'The trip has been removed from your history.',
    failedToDeleteTrip: 'Failed to delete trip.',
    failedToLoadSettings: 'Failed to load settings',
    failedToSaveThemePreference: 'Failed to save theme preference',
    failedToSaveLanguagePreference: 'Failed to save language preference',

    migrateTripsHistory: 'Migrate Trip History (Dev)',
    clearTrackingData: 'Clear Tracking Data (Dev)',

    appDescription: 'This app automatically tracks your location to detect when you enter or exit the Schengen area.',
    schengenRuleExplanation: 'You can stay in the Schengen area for up to 90 days within any 180-day period.',
    countryNames: {},
  },

  zh: {
    appName: '申根计算器',

    back: '← 返回',
    cancel: '取消',
    confirm: '确认',
    delete: '删除',
    save: '保存',
    settings: '设置',
    error: '错误',
    success: '成功',
    loading: '加载中',
    unknown: '未知',

    schengenCalculator: '申根计算器',
    status: '状态',
    activeTracking: '正在追踪',
    inactive: '未启用',
    daysUntilPeriodEnds: '距离 180 天周期结束的天数',
    daysUsed: '已用天数',
    daysLeft: '剩余天数',
    daysUsedInSchengen: '申根已用天数',
    daysRemaining: '剩余天数',
    currentLocation: '当前位置',
    schengenEntries180Days: '申根入境次数（180 天）',
    schengenExits180Days: '申根出境次数（180 天）',
    tripStartDate: '旅行开始日期',
    tracking: '正在追踪...',
    notTracking: '未追踪',
    notAvailable: '无',
    activeSchengenTripInfo: '当前正在进行申根旅行。天数会根据过去 180 天内的所有入境记录计算。',
    schengenRuleInfo: '追踪你的申根区访问，并计算 90/180 天规则下的剩余天数。',
    monitoringSchengenBorderCrossings: '正在监测申根边境通行',
    entries: '入境次数',
    exits: '出境次数',
    startTracking: '开始追踪',
    stopTracking: '停止追踪',
    viewTripHistory: '查看旅行记录',
    entryExitHistory: '入境/出境记录',
    entry: '入境',
    exit: '出境',

    tripHistory: '旅行记录',
    noTripHistoryYet: '暂无旅行记录',
    completeTripToSeeHistory: '完成一次追踪后，旅行记录会显示在这里',
    trip: '旅行',
    days: '天',
    from: '从',
    to: '到',
    schengenDays: '申根天数',
    countriesVisited: '到访国家',
    tapForDetails: '点按查看详情',
    swipeLeftToDelete: '向左滑动显示删除按钮',
    noTripsYet: '暂无旅行',
    active: '进行中',
    started: '开始',
    ended: '结束',
    countries: '国家',
    viewFullDetails: '查看完整详情',

    tripDetails: '旅行详情',
    tripOverview: '旅行概览',
    duration: '时长',
    startDate: '开始日期',
    endDate: '结束日期',
    totalEntries: '入境总次数',
    entryExitLog: '入境/出境日志',
    noEntryExitData: '暂无入境/出境数据',
    stillInCountry: '仍在该国家',
    statusActiveOngoing: '状态：🟢 进行中',
    totalExits: '出境总次数',
    countryRecords: '国家记录',
    noCountryRecordsYet: '暂无国家记录',
    current: '当前',

    theme: '主题',
    language: '语言',
    auto: '自动',
    light: '浅色',
    dark: '深色',
    followSystemTheme: '跟随系统主题',
    alwaysUseLightTheme: '始终使用浅色主题',
    alwaysUseDarkTheme: '始终使用深色主题',
    loadingSettings: '正在加载设置...',

    permissionRequired: '需要权限',
    locationPermissionRequired: '需要位置权限才能追踪你的旅行。',
    trackingStarted: '已开始追踪',
    yourTripIsBeingTracked: '你的旅行正在被追踪。',
    failedToStartTracking: '无法开始追踪。请重试。',
    stopTrackingTitle: '停止追踪',
    stopTrackingMessage: '确定要停止追踪这次旅行吗？',
    stop: '停止',
    trackingStopped: '已停止追踪',
    tripSavedToHistory: '你的旅行已保存到记录中。',
    failedToStopTracking: '无法停止追踪。请重试。',
    dataMigrationCompleted: '数据迁移已完成。',
    failedToMigrateData: '数据迁移失败。请重试。',
    trackingDataCleared: '追踪数据已清除。',
    failedToClearData: '无法清除数据。',
    tripDeleted: '旅行已删除',
    tripRemovedFromHistory: '这次旅行已从记录中移除。',
    failedToDeleteTrip: '无法删除旅行。',
    failedToLoadSettings: '无法加载设置',
    failedToSaveThemePreference: '无法保存主题偏好',
    failedToSaveLanguagePreference: '无法保存语言偏好',

    migrateTripsHistory: '迁移旅行记录（开发）',
    clearTrackingData: '清除追踪数据（开发）',

    appDescription: '此应用会自动追踪你的位置，以检测你何时进入或离开申根区。',
    schengenRuleExplanation: '在任意 180 天周期内，你最多可以在申根区停留 90 天。',
    countryNames: {
      'Austria': '奥地利',
      'Belgium': '比利时',
      'Bulgaria': '保加利亚',
      'Croatia': '克罗地亚',
      'CzechRepublic': '捷克共和国',
      'Denmark': '丹麦',
      'Estonia': '爱沙尼亚',
      'Finland': '芬兰',
      'France': '法国',
      'Germany': '德国',
      'Greece': '希腊',
      'Hungary': '匈牙利',
      'Iceland': '冰岛',
      'Italy': '意大利',
      'Latvia': '拉脱维亚',
      'Liechtenstein': '列支敦士登',
      'Lithuania': '立陶宛',
      'Luxembourg': '卢森堡',
      'Malta': '马耳他',
      'Netherlands': '荷兰',
      'Norway': '挪威',
      'Poland': '波兰',
      'Portugal': '葡萄牙',
      'Romania': '罗马尼亚',
      'Slovakia': '斯洛伐克',
      'Slovenia': '斯洛文尼亚',
      'Spain': '西班牙',
      'Sweden': '瑞典',
      'Switzerland': '瑞士',
      'Outside Schengen': '申根区外',
    },
  },

  hi: {
    appName: 'शेंगेन कैलकुलेटर',

    back: '← वापस',
    cancel: 'रद्द करें',
    confirm: 'पुष्टि करें',
    delete: 'हटाएं',
    save: 'सहेजें',
    settings: 'सेटिंग्स',
    error: 'त्रुटि',
    success: 'सफलता',
    loading: 'लोड हो रहा है',
    unknown: 'अज्ञात',

    schengenCalculator: 'शेंगेन कैलकुलेटर',
    status: 'स्थिति',
    activeTracking: 'ट्रैकिंग चालू',
    inactive: 'बंद',
    daysUntilPeriodEnds: '180-दिन की अवधि खत्म होने तक दिन',
    daysUsed: 'उपयोग किए गए दिन',
    daysLeft: 'बचे हुए दिन',
    daysUsedInSchengen: 'शेंगेन में उपयोग किए गए दिन',
    daysRemaining: 'बचे हुए दिन',
    currentLocation: 'वर्तमान लोकेशन',
    schengenEntries180Days: 'शेंगेन प्रवेश (180 दिन)',
    schengenExits180Days: 'शेंगेन निकास (180 दिन)',
    tripStartDate: 'यात्रा आरंभ तिथि',
    tracking: 'ट्रैकिंग हो रही है...',
    notTracking: 'ट्रैकिंग बंद है',
    notAvailable: 'उपलब्ध नहीं',
    activeSchengenTripInfo: 'आप अभी सक्रिय शेंगेन यात्रा में हैं। दिन पिछले 180 दिनों की सभी प्रविष्टियों से गिने जाते हैं।',
    schengenRuleInfo: 'अपनी शेंगेन यात्राओं को ट्रैक करें और 90/180 दिन नियम के तहत बचे हुए दिन गणना करें।',
    monitoringSchengenBorderCrossings: 'शेंगेन सीमा पार करने की निगरानी हो रही है',
    entries: 'प्रवेश',
    exits: 'निकास',
    startTracking: 'ट्रैकिंग शुरू करें',
    stopTracking: 'ट्रैकिंग रोकें',
    viewTripHistory: 'यात्रा इतिहास देखें',
    entryExitHistory: 'प्रवेश/निकास इतिहास',
    entry: 'प्रवेश',
    exit: 'निकास',

    tripHistory: 'यात्रा इतिहास',
    noTripHistoryYet: 'अभी कोई यात्रा इतिहास नहीं',
    completeTripToSeeHistory: 'अपनी यात्राएं यहां देखने के लिए एक ट्रैकिंग सत्र पूरा करें',
    trip: 'यात्रा',
    days: 'दिन',
    from: 'से',
    to: 'तक',
    schengenDays: 'शेंगेन दिन',
    countriesVisited: 'देखे गए देश',
    tapForDetails: 'विवरण के लिए टैप करें',
    swipeLeftToDelete: 'हटाने का बटन दिखाने के लिए बाएं स्वाइप करें',
    noTripsYet: 'अभी कोई यात्रा नहीं',
    active: 'सक्रिय',
    started: 'शुरू',
    ended: 'समाप्त',
    countries: 'देश',
    viewFullDetails: 'पूरा विवरण देखें',

    tripDetails: 'यात्रा विवरण',
    tripOverview: 'यात्रा सारांश',
    duration: 'अवधि',
    startDate: 'आरंभ तिथि',
    endDate: 'समाप्ति तिथि',
    totalEntries: 'कुल प्रवेश',
    entryExitLog: 'प्रवेश/निकास लॉग',
    noEntryExitData: 'कोई प्रवेश/निकास डेटा उपलब्ध नहीं',
    stillInCountry: 'अभी भी देश में',
    statusActiveOngoing: 'स्थिति: 🟢 सक्रिय (जारी)',
    totalExits: 'कुल निकास',
    countryRecords: 'देश रिकॉर्ड',
    noCountryRecordsYet: 'अभी कोई देश रिकॉर्ड नहीं',
    current: 'वर्तमान',

    theme: 'थीम',
    language: 'भाषा',
    auto: 'ऑटो',
    light: 'लाइट',
    dark: 'डार्क',
    followSystemTheme: 'सिस्टम थीम का पालन करें',
    alwaysUseLightTheme: 'हमेशा लाइट थीम इस्तेमाल करें',
    alwaysUseDarkTheme: 'हमेशा डार्क थीम इस्तेमाल करें',
    loadingSettings: 'सेटिंग्स लोड हो रही हैं...',

    permissionRequired: 'अनुमति आवश्यक',
    locationPermissionRequired: 'आपकी यात्राएं ट्रैक करने के लिए लोकेशन अनुमति आवश्यक है।',
    trackingStarted: 'ट्रैकिंग शुरू हुई',
    yourTripIsBeingTracked: 'आपकी यात्रा अब ट्रैक की जा रही है।',
    failedToStartTracking: 'ट्रैकिंग शुरू नहीं हो सकी। कृपया फिर कोशिश करें।',
    stopTrackingTitle: 'ट्रैकिंग रोकें',
    stopTrackingMessage: 'क्या आप वाकई इस यात्रा की ट्रैकिंग रोकना चाहते हैं?',
    stop: 'रोकें',
    trackingStopped: 'ट्रैकिंग बंद हुई',
    tripSavedToHistory: 'आपकी यात्रा इतिहास में सहेज दी गई है।',
    failedToStopTracking: 'ट्रैकिंग रोक नहीं सके। कृपया फिर कोशिश करें।',
    dataMigrationCompleted: 'डेटा माइग्रेशन सफलतापूर्वक पूरा हुआ।',
    failedToMigrateData: 'डेटा माइग्रेशन विफल रहा। कृपया फिर कोशिश करें।',
    trackingDataCleared: 'ट्रैकिंग डेटा साफ कर दिया गया।',
    failedToClearData: 'डेटा साफ नहीं हो सका।',
    tripDeleted: 'यात्रा हटाई गई',
    tripRemovedFromHistory: 'यात्रा आपके इतिहास से हटा दी गई है।',
    failedToDeleteTrip: 'यात्रा हटाई नहीं जा सकी।',
    failedToLoadSettings: 'सेटिंग्स लोड नहीं हो सकीं',
    failedToSaveThemePreference: 'थीम पसंद सहेजी नहीं जा सकी',
    failedToSaveLanguagePreference: 'भाषा पसंद सहेजी नहीं जा सकी',

    migrateTripsHistory: 'यात्रा इतिहास माइग्रेट करें (Dev)',
    clearTrackingData: 'ट्रैकिंग डेटा साफ करें (Dev)',

    appDescription: 'यह ऐप शेंगेन क्षेत्र में आपके प्रवेश और निकास का पता लगाने के लिए आपकी लोकेशन अपने आप ट्रैक करता है।',
    schengenRuleExplanation: 'किसी भी 180-दिन की अवधि में आप शेंगेन क्षेत्र में अधिकतम 90 दिन रह सकते हैं।',
    countryNames: {
      'Austria': 'ऑस्ट्रिया',
      'Belgium': 'बेल्जियम',
      'Bulgaria': 'बुल्गारिया',
      'Croatia': 'क्रोएशिया',
      'CzechRepublic': 'चेक गणराज्य',
      'Denmark': 'डेनमार्क',
      'Estonia': 'एस्टोनिया',
      'Finland': 'फिनलैंड',
      'France': 'फ्रांस',
      'Germany': 'जर्मनी',
      'Greece': 'ग्रीस',
      'Hungary': 'हंगरी',
      'Iceland': 'आइसलैंड',
      'Italy': 'इटली',
      'Latvia': 'लातविया',
      'Liechtenstein': 'लिचेंस्टीन',
      'Lithuania': 'लिथुआनिया',
      'Luxembourg': 'लक्जमबर्ग',
      'Malta': 'माल्टा',
      'Netherlands': 'नीदरलैंड',
      'Norway': 'नॉर्वे',
      'Poland': 'पोलैंड',
      'Portugal': 'पुर्तगाल',
      'Romania': 'रोमानिया',
      'Slovakia': 'स्लोवाकिया',
      'Slovenia': 'स्लोवेनिया',
      'Spain': 'स्पेन',
      'Sweden': 'स्वीडन',
      'Switzerland': 'स्विट्जरलैंड',
      'Outside Schengen': 'शेंगेन के बाहर',
    },
  },

  tr: {
    appName: 'Schengen Hesaplayıcı',

    back: '← Geri',
    cancel: 'İptal',
    confirm: 'Onayla',
    delete: 'Sil',
    save: 'Kaydet',
    settings: 'Ayarlar',
    error: 'Hata',
    success: 'Başarılı',
    loading: 'Yükleniyor',
    unknown: 'Bilinmiyor',

    schengenCalculator: 'Schengen Hesaplayıcı',
    status: 'Durum',
    activeTracking: 'Aktif Takip',
    inactive: 'Pasif',
    daysUntilPeriodEnds: '180 günlük dönem bitene kadar kalan gün',
    daysUsed: 'Kullanılan gün',
    daysLeft: 'Kalan gün',
    daysUsedInSchengen: 'Schengen’de Kullanılan Gün',
    daysRemaining: 'Kalan Gün',
    currentLocation: 'Mevcut Konum',
    schengenEntries180Days: 'Schengen Girişleri (180 gün)',
    schengenExits180Days: 'Schengen Çıkışları (180 gün)',
    tripStartDate: 'Seyahat Başlangıç Tarihi',
    tracking: 'Takip ediliyor...',
    notTracking: 'Takip edilmiyor',
    notAvailable: 'Yok',
    activeSchengenTripInfo: 'Şu anda aktif bir Schengen seyahatindesiniz. Günler son 180 gündeki tüm girişlere göre hesaplanır.',
    schengenRuleInfo: 'Schengen bölgesi ziyaretlerinizi takip edin ve 90/180 gün kuralına göre kalan günleri hesaplayın.',
    monitoringSchengenBorderCrossings: 'Schengen sınır geçişleri izleniyor',
    entries: 'Girişler',
    exits: 'Çıkışlar',
    startTracking: 'Takibi Başlat',
    stopTracking: 'Takibi Durdur',
    viewTripHistory: 'Seyahat Geçmişini Gör',
    entryExitHistory: 'Giriş/Çıkış Geçmişi',
    entry: 'Giriş',
    exit: 'Çıkış',

    tripHistory: 'Seyahat Geçmişi',
    noTripHistoryYet: 'Henüz seyahat geçmişi yok',
    completeTripToSeeHistory: 'Seyahatlerinizi burada görmek için bir takip oturumunu tamamlayın',
    trip: 'Seyahat',
    days: 'gün',
    from: 'Başlangıç',
    to: 'Bitiş',
    schengenDays: 'Schengen Günleri',
    countriesVisited: 'Ziyaret Edilen Ülkeler',
    tapForDetails: 'Ayrıntılar için dokun',
    swipeLeftToDelete: 'Sil düğmesini göstermek için sola kaydırın',
    noTripsYet: 'Henüz seyahat yok',
    active: 'Aktif',
    started: 'Başladı',
    ended: 'Bitti',
    countries: 'Ülkeler',
    viewFullDetails: 'Tüm Ayrıntıları Gör',

    tripDetails: 'Seyahat Ayrıntıları',
    tripOverview: 'Seyahat Özeti',
    duration: 'Süre',
    startDate: 'Başlangıç Tarihi',
    endDate: 'Bitiş Tarihi',
    totalEntries: 'Toplam Giriş',
    entryExitLog: 'Giriş/Çıkış Kaydı',
    noEntryExitData: 'Giriş/çıkış verisi yok',
    stillInCountry: 'Hâlâ ülkede',
    statusActiveOngoing: 'Durum: 🟢 Aktif (Devam ediyor)',
    totalExits: 'Toplam Çıkış',
    countryRecords: 'Ülke Kayıtları',
    noCountryRecordsYet: 'Henüz ülke kaydı yok',
    current: 'Mevcut',

    theme: 'Tema',
    language: 'Dil',
    auto: 'Otomatik',
    light: 'Açık',
    dark: 'Koyu',
    followSystemTheme: 'Sistem temasını takip et',
    alwaysUseLightTheme: 'Her zaman açık temayı kullan',
    alwaysUseDarkTheme: 'Her zaman koyu temayı kullan',
    loadingSettings: 'Ayarlar yükleniyor...',

    permissionRequired: 'İzin Gerekli',
    locationPermissionRequired: 'Seyahatlerinizi takip etmek için konum izni gereklidir.',
    trackingStarted: 'Takip Başladı',
    yourTripIsBeingTracked: 'Seyahatiniz artık takip ediliyor.',
    failedToStartTracking: 'Takip başlatılamadı. Lütfen tekrar deneyin.',
    stopTrackingTitle: 'Takibi Durdur',
    stopTrackingMessage: 'Bu seyahatin takibini durdurmak istediğinizden emin misiniz?',
    stop: 'Durdur',
    trackingStopped: 'Takip Durduruldu',
    tripSavedToHistory: 'Seyahatiniz geçmişe kaydedildi.',
    failedToStopTracking: 'Takip durdurulamadı. Lütfen tekrar deneyin.',
    dataMigrationCompleted: 'Veri taşıma başarıyla tamamlandı.',
    failedToMigrateData: 'Veri taşıma başarısız oldu. Lütfen tekrar deneyin.',
    trackingDataCleared: 'Takip verileri temizlendi.',
    failedToClearData: 'Veriler temizlenemedi.',
    tripDeleted: 'Seyahat Silindi',
    tripRemovedFromHistory: 'Seyahat geçmişinizden kaldırıldı.',
    failedToDeleteTrip: 'Seyahat silinemedi.',
    failedToLoadSettings: 'Ayarlar yüklenemedi',
    failedToSaveThemePreference: 'Tema tercihi kaydedilemedi',
    failedToSaveLanguagePreference: 'Dil tercihi kaydedilemedi',

    migrateTripsHistory: 'Seyahat Geçmişini Taşı (Dev)',
    clearTrackingData: 'Takip Verilerini Temizle (Dev)',

    appDescription: 'Bu uygulama, Schengen bölgesine giriş ve çıkışlarınızı algılamak için konumunuzu otomatik olarak takip eder.',
    schengenRuleExplanation: 'Herhangi bir 180 günlük dönem içinde Schengen bölgesinde en fazla 90 gün kalabilirsiniz.',
    countryNames: {
      'Austria': 'Avusturya',
      'Belgium': 'Belçika',
      'Bulgaria': 'Bulgaristan',
      'Croatia': 'Hırvatistan',
      'CzechRepublic': 'Çek Cumhuriyeti',
      'Denmark': 'Danimarka',
      'Estonia': 'Estonya',
      'Finland': 'Finlandiya',
      'France': 'Fransa',
      'Germany': 'Almanya',
      'Greece': 'Yunanistan',
      'Hungary': 'Macaristan',
      'Iceland': 'İzlanda',
      'Italy': 'İtalya',
      'Latvia': 'Letonya',
      'Liechtenstein': 'Lihtenştayn',
      'Lithuania': 'Litvanya',
      'Luxembourg': 'Lüksemburg',
      'Malta': 'Malta',
      'Netherlands': 'Hollanda',
      'Norway': 'Norveç',
      'Poland': 'Polonya',
      'Portugal': 'Portekiz',
      'Romania': 'Romanya',
      'Slovakia': 'Slovakya',
      'Slovenia': 'Slovenya',
      'Spain': 'İspanya',
      'Sweden': 'İsveç',
      'Switzerland': 'İsviçre',
      'Outside Schengen': 'Schengen Dışı',
    },
  },

  ar: {
    appName: 'حاسبة شنغن',

    back: '← رجوع',
    cancel: 'إلغاء',
    confirm: 'تأكيد',
    delete: 'حذف',
    save: 'حفظ',
    settings: 'الإعدادات',
    error: 'خطأ',
    success: 'نجاح',
    loading: 'جار التحميل',
    unknown: 'غير معروف',

    schengenCalculator: 'حاسبة شنغن',
    status: 'الحالة',
    activeTracking: 'التتبع نشط',
    inactive: 'غير نشط',
    daysUntilPeriodEnds: 'الأيام المتبقية حتى نهاية فترة 180 يوماً',
    daysUsed: 'الأيام المستخدمة',
    daysLeft: 'الأيام المتبقية',
    daysUsedInSchengen: 'الأيام المستخدمة في شنغن',
    daysRemaining: 'الأيام المتبقية',
    currentLocation: 'الموقع الحالي',
    schengenEntries180Days: 'دخول شنغن (180 يوماً)',
    schengenExits180Days: 'خروج شنغن (180 يوماً)',
    tripStartDate: 'تاريخ بداية الرحلة',
    tracking: 'جار التتبع...',
    notTracking: 'لا يتم التتبع',
    notAvailable: 'غير متاح',
    activeSchengenTripInfo: 'أنت حالياً في رحلة شنغن نشطة. يتم حساب الأيام من جميع مرات الدخول خلال آخر 180 يوماً.',
    schengenRuleInfo: 'تتبع زياراتك لمنطقة شنغن واحسب الأيام المتبقية وفق قاعدة 90/180 يوماً.',
    monitoringSchengenBorderCrossings: 'تتم مراقبة عبور حدود شنغن',
    entries: 'الدخول',
    exits: 'الخروج',
    startTracking: 'بدء التتبع',
    stopTracking: 'إيقاف التتبع',
    viewTripHistory: 'عرض سجل الرحلات',
    entryExitHistory: 'سجل الدخول/الخروج',
    entry: 'دخول',
    exit: 'خروج',

    tripHistory: 'سجل الرحلات',
    noTripHistoryYet: 'لا يوجد سجل رحلات بعد',
    completeTripToSeeHistory: 'أكمل جلسة تتبع لعرض رحلاتك هنا',
    trip: 'رحلة',
    days: 'أيام',
    from: 'من',
    to: 'إلى',
    schengenDays: 'أيام شنغن',
    countriesVisited: 'الدول التي تمت زيارتها',
    tapForDetails: 'اضغط للتفاصيل',
    swipeLeftToDelete: 'اسحب لليسار لإظهار زر الحذف',
    noTripsYet: 'لا توجد رحلات بعد',
    active: 'نشطة',
    started: 'بدأت',
    ended: 'انتهت',
    countries: 'الدول',
    viewFullDetails: 'عرض التفاصيل الكاملة',

    tripDetails: 'تفاصيل الرحلة',
    tripOverview: 'ملخص الرحلة',
    duration: 'المدة',
    startDate: 'تاريخ البداية',
    endDate: 'تاريخ النهاية',
    totalEntries: 'إجمالي مرات الدخول',
    entryExitLog: 'سجل الدخول/الخروج',
    noEntryExitData: 'لا توجد بيانات دخول/خروج',
    stillInCountry: 'ما زلت في الدولة',
    statusActiveOngoing: 'الحالة: 🟢 نشطة (مستمرة)',
    totalExits: 'إجمالي مرات الخروج',
    countryRecords: 'سجلات الدول',
    noCountryRecordsYet: 'لا توجد سجلات دول بعد',
    current: 'الحالي',

    theme: 'المظهر',
    language: 'اللغة',
    auto: 'تلقائي',
    light: 'فاتح',
    dark: 'داكن',
    followSystemTheme: 'اتبع مظهر النظام',
    alwaysUseLightTheme: 'استخدم المظهر الفاتح دائماً',
    alwaysUseDarkTheme: 'استخدم المظهر الداكن دائماً',
    loadingSettings: 'جار تحميل الإعدادات...',

    permissionRequired: 'الإذن مطلوب',
    locationPermissionRequired: 'إذن الموقع مطلوب لتتبع رحلاتك.',
    trackingStarted: 'بدأ التتبع',
    yourTripIsBeingTracked: 'يتم الآن تتبع رحلتك.',
    failedToStartTracking: 'تعذر بدء التتبع. يرجى المحاولة مرة أخرى.',
    stopTrackingTitle: 'إيقاف التتبع',
    stopTrackingMessage: 'هل أنت متأكد أنك تريد إيقاف تتبع هذه الرحلة؟',
    stop: 'إيقاف',
    trackingStopped: 'تم إيقاف التتبع',
    tripSavedToHistory: 'تم حفظ رحلتك في السجل.',
    failedToStopTracking: 'تعذر إيقاف التتبع. يرجى المحاولة مرة أخرى.',
    dataMigrationCompleted: 'اكتملت عملية ترحيل البيانات بنجاح.',
    failedToMigrateData: 'فشل ترحيل البيانات. يرجى المحاولة مرة أخرى.',
    trackingDataCleared: 'تم مسح بيانات التتبع.',
    failedToClearData: 'تعذر مسح البيانات.',
    tripDeleted: 'تم حذف الرحلة',
    tripRemovedFromHistory: 'تمت إزالة الرحلة من سجلك.',
    failedToDeleteTrip: 'تعذر حذف الرحلة.',
    failedToLoadSettings: 'تعذر تحميل الإعدادات',
    failedToSaveThemePreference: 'تعذر حفظ تفضيل المظهر',
    failedToSaveLanguagePreference: 'تعذر حفظ تفضيل اللغة',

    migrateTripsHistory: 'ترحيل سجل الرحلات (Dev)',
    clearTrackingData: 'مسح بيانات التتبع (Dev)',

    appDescription: 'يتتبع هذا التطبيق موقعك تلقائياً لاكتشاف دخولك إلى منطقة شنغن أو خروجك منها.',
    schengenRuleExplanation: 'يمكنك البقاء في منطقة شنغن لمدة تصل إلى 90 يوماً ضمن أي فترة قدرها 180 يوماً.',
    countryNames: {
      'Austria': 'النمسا',
      'Belgium': 'بلجيكا',
      'Bulgaria': 'بلغاريا',
      'Croatia': 'كرواتيا',
      'CzechRepublic': 'جمهورية التشيك',
      'Denmark': 'الدنمارك',
      'Estonia': 'إستونيا',
      'Finland': 'فنلندا',
      'France': 'فرنسا',
      'Germany': 'ألمانيا',
      'Greece': 'اليونان',
      'Hungary': 'المجر',
      'Iceland': 'آيسلندا',
      'Italy': 'إيطاليا',
      'Latvia': 'لاتفيا',
      'Liechtenstein': 'ليختنشتاين',
      'Lithuania': 'ليتوانيا',
      'Luxembourg': 'لوكسمبورغ',
      'Malta': 'مالطا',
      'Netherlands': 'هولندا',
      'Norway': 'النرويج',
      'Poland': 'بولندا',
      'Portugal': 'البرتغال',
      'Romania': 'رومانيا',
      'Slovakia': 'سلوفاكيا',
      'Slovenia': 'سلوفينيا',
      'Spain': 'إسبانيا',
      'Sweden': 'السويد',
      'Switzerland': 'سويسرا',
      'Outside Schengen': 'خارج شنغن',
    },
  },
};

export function getLanguageStrings(language: LanguagePreference): LanguageStrings {
  return LANGUAGE_DATA[language] || LANGUAGE_DATA.en;
}

export function t(key: Exclude<keyof LanguageStrings, 'countryNames'>, language: LanguagePreference): string {
  const strings = getLanguageStrings(language);
  return strings[key] || LANGUAGE_DATA.en[key] || key;
}

export type { LanguagePreference };
