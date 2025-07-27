import { LanguagePreference } from '../services/SettingsService';

// Language data structure for internationalization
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
  
  // Settings Screen
  theme: string;
  language: string;
  auto: string;
  light: string;
  dark: string;
  followSystemTheme: string;
  alwaysUseLightTheme: string;
  alwaysUseDarkTheme: string;
  settingsAutomaticallySaved: string;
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
}

// Language data for each supported language
export const LANGUAGE_DATA: Record<LanguagePreference, LanguageStrings> = {
  en: {
    // App Info
    appName: 'Schengen Calculator',
    
    // Common UI Elements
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
    
    // Main Screen
    schengenCalculator: 'Schengen Calculator',
    status: 'Status',
    activeTracking: 'Active Tracking',
    inactive: 'Inactive',
    daysUntilPeriodEnds: 'Days until 180-day period ends',
    daysUsed: 'Days Used',
    daysLeft: 'Days Left',
    entries: 'Entries',
    exits: 'Exits',
    startTracking: 'Start Tracking',
    stopTracking: 'Stop Tracking',
    viewTripHistory: 'View Trip History',
    entryExitHistory: 'Entry/Exit History',
    entry: 'Entry',
    exit: 'Exit',
    
    // Trip History Screen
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
    
    // Trip Details Modal
    tripDetails: 'Trip Details',
    tripOverview: 'Trip Overview',
    duration: 'Duration',
    startDate: 'Start Date',
    endDate: 'End Date',
    totalEntries: 'Total Entries',
    entryExitLog: 'Entry/Exit Log',
    noEntryExitData: 'No entry/exit data available',
    stillInCountry: 'Still in country',
    
    // Settings Screen
    theme: 'Theme',
    language: 'Language',
    auto: 'Auto',
    light: 'Light',
    dark: 'Dark',
    followSystemTheme: 'Follow system theme',
    alwaysUseLightTheme: 'Always use light theme',
    alwaysUseDarkTheme: 'Always use dark theme',
    settingsAutomaticallySaved: 'Settings are automatically saved. Theme changes will take effect immediately when supported by your device.',
    loadingSettings: 'Loading Settings...',
    
    // Alert Messages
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
    
    // Development/Debug
    migrateTripsHistory: 'Migrate Trip History (Dev)',
    clearTrackingData: 'Clear Tracking Data (Dev)',
    
    // Info Text
    appDescription: 'This app automatically tracks your location to detect when you enter or exit the Schengen area.',
    schengenRuleExplanation: 'You can stay in the Schengen area for up to 90 days within any 180-day period.',
  },
  
  es: {
    // App Info
    appName: 'Calculadora Schengen',
    
    // Common UI Elements
    back: '← Atrás',
    cancel: 'Cancelar',
    confirm: 'Confirmar',
    delete: 'Eliminar',
    save: 'Guardar',
    settings: 'Configuración',
    error: 'Error',
    success: 'Éxito',
    loading: 'Cargando',
    unknown: 'Desconocido',
    
    // Main Screen
    schengenCalculator: 'Calculadora Schengen',
    status: 'Estado',
    activeTracking: 'Seguimiento Activo',
    inactive: 'Inactivo',
    daysUntilPeriodEnds: 'Días hasta que termine el período de 180 días',
    daysUsed: 'Días Utilizados',
    daysLeft: 'Días Restantes',
    entries: 'Entradas',
    exits: 'Salidas',
    startTracking: 'Iniciar Seguimiento',
    stopTracking: 'Detener Seguimiento',
    viewTripHistory: 'Ver Historial de Viajes',
    entryExitHistory: 'Historial de Entradas/Salidas',
    entry: 'Entrada',
    exit: 'Salida',
    
    // Trip History Screen
    tripHistory: 'Historial de Viajes',
    noTripHistoryYet: 'Aún no hay historial de viajes',
    completeTripToSeeHistory: 'Completa una sesión de seguimiento para ver tus viajes aquí',
    trip: 'Viaje',
    days: 'días',
    from: 'Desde',
    to: 'Hasta',
    schengenDays: 'Días Schengen',
    countriesVisited: 'Países Visitados',
    tapForDetails: 'Toca para detalles',
    swipeLeftToDelete: 'Desliza a la izquierda para mostrar el botón de eliminar',
    
    // Trip Details Modal
    tripDetails: 'Detalles del Viaje',
    tripOverview: 'Resumen del Viaje',
    duration: 'Duración',
    startDate: 'Fecha de Inicio',
    endDate: 'Fecha de Fin',
    totalEntries: 'Total de Entradas',
    entryExitLog: 'Registro de Entradas/Salidas',
    noEntryExitData: 'No hay datos de entrada/salida disponibles',
    stillInCountry: 'Aún en el país',
    
    // Settings Screen
    theme: 'Tema',
    language: 'Idioma',
    auto: 'Automático',
    light: 'Claro',
    dark: 'Oscuro',
    followSystemTheme: 'Seguir tema del sistema',
    alwaysUseLightTheme: 'Usar siempre tema claro',
    alwaysUseDarkTheme: 'Usar siempre tema oscuro',
    settingsAutomaticallySaved: 'La configuración se guarda automáticamente. Los cambios de tema tendrán efecto inmediatamente cuando sea compatible con tu dispositivo.',
    loadingSettings: 'Cargando Configuración...',
    
    // Alert Messages
    permissionRequired: 'Permiso Requerido',
    locationPermissionRequired: 'Se requiere permiso de ubicación para rastrear tus viajes.',
    trackingStarted: 'Seguimiento Iniciado',
    yourTripIsBeingTracked: 'Tu viaje está siendo rastreado.',
    failedToStartTracking: 'Error al iniciar el seguimiento. Por favor intenta de nuevo.',
    stopTrackingTitle: 'Detener Seguimiento',
    stopTrackingMessage: '¿Estás seguro de que quieres detener el seguimiento de este viaje?',
    stop: 'Detener',
    trackingStopped: 'Seguimiento Detenido',
    tripSavedToHistory: 'Tu viaje ha sido guardado en el historial.',
    failedToStopTracking: 'Error al detener el seguimiento. Por favor intenta de nuevo.',
    dataMigrationCompleted: 'Migración de datos completada exitosamente.',
    failedToMigrateData: 'Error al migrar datos. Por favor intenta de nuevo.',
    trackingDataCleared: 'Datos de seguimiento eliminados.',
    failedToClearData: 'Error al eliminar datos.',
    tripDeleted: 'Viaje Eliminado',
    tripRemovedFromHistory: 'El viaje ha sido eliminado de tu historial.',
    failedToDeleteTrip: 'Error al eliminar viaje.',
    failedToLoadSettings: 'Error al cargar configuración',
    failedToSaveThemePreference: 'Error al guardar preferencia de tema',
    failedToSaveLanguagePreference: 'Error al guardar preferencia de idioma',
    
    // Development/Debug
    migrateTripsHistory: 'Migrar Historial de Viajes (Dev)',
    clearTrackingData: 'Limpiar Datos de Seguimiento (Dev)',
    
    // Info Text
    appDescription: 'Esta aplicación rastrea automáticamente tu ubicación para detectar cuándo entras o sales del área Schengen.',
    schengenRuleExplanation: 'Puedes permanecer en el área Schengen hasta 90 días dentro de cualquier período de 180 días.',
  },
  
  fr: {
    // App Info
    appName: 'Calculatrice Schengen',
    
    // Common UI Elements
    back: '← Retour',
    cancel: 'Annuler',
    confirm: 'Confirmer',
    delete: 'Supprimer',
    save: 'Sauvegarder',
    settings: 'Paramètres',
    error: 'Erreur',
    success: 'Succès',
    loading: 'Chargement',
    unknown: 'Inconnu',
    
    // Main Screen
    schengenCalculator: 'Calculatrice Schengen',
    status: 'Statut',
    activeTracking: 'Suivi Actif',
    inactive: 'Inactif',
    daysUntilPeriodEnds: 'Jours jusqu\'à la fin de la période de 180 jours',
    daysUsed: 'Jours Utilisés',
    daysLeft: 'Jours Restants',
    entries: 'Entrées',
    exits: 'Sorties',
    startTracking: 'Commencer le Suivi',
    stopTracking: 'Arrêter le Suivi',
    viewTripHistory: 'Voir l\'Historique des Voyages',
    entryExitHistory: 'Historique des Entrées/Sorties',
    entry: 'Entrée',
    exit: 'Sortie',
    
    // Trip History Screen
    tripHistory: 'Historique des Voyages',
    noTripHistoryYet: 'Aucun historique de voyage pour le moment',
    completeTripToSeeHistory: 'Terminez une session de suivi pour voir vos voyages ici',
    trip: 'Voyage',
    days: 'jours',
    from: 'De',
    to: 'À',
    schengenDays: 'Jours Schengen',
    countriesVisited: 'Pays Visités',
    tapForDetails: 'Appuyez pour les détails',
    swipeLeftToDelete: 'Glissez vers la gauche pour révéler le bouton supprimer',
    
    // Trip Details Modal
    tripDetails: 'Détails du Voyage',
    tripOverview: 'Aperçu du Voyage',
    duration: 'Durée',
    startDate: 'Date de Début',
    endDate: 'Date de Fin',
    totalEntries: 'Total des Entrées',
    entryExitLog: 'Journal des Entrées/Sorties',
    noEntryExitData: 'Aucune donnée d\'entrée/sortie disponible',
    stillInCountry: 'Toujours dans le pays',
    
    // Settings Screen
    theme: 'Thème',
    language: 'Langue',
    auto: 'Auto',
    light: 'Clair',
    dark: 'Sombre',
    followSystemTheme: 'Suivre le thème du système',
    alwaysUseLightTheme: 'Toujours utiliser le thème clair',
    alwaysUseDarkTheme: 'Toujours utiliser le thème sombre',
    settingsAutomaticallySaved: 'Les paramètres sont sauvegardés automatiquement. Les changements de thème prendront effet immédiatement lorsque supportés par votre appareil.',
    loadingSettings: 'Chargement des Paramètres...',
    
    // Alert Messages
    permissionRequired: 'Permission Requise',
    locationPermissionRequired: 'La permission de localisation est requise pour suivre vos voyages.',
    trackingStarted: 'Suivi Commencé',
    yourTripIsBeingTracked: 'Votre voyage est maintenant suivi.',
    failedToStartTracking: 'Échec du démarrage du suivi. Veuillez réessayer.',
    stopTrackingTitle: 'Arrêter le Suivi',
    stopTrackingMessage: 'Êtes-vous sûr de vouloir arrêter le suivi de ce voyage?',
    stop: 'Arrêter',
    trackingStopped: 'Suivi Arrêté',
    tripSavedToHistory: 'Votre voyage a été sauvegardé dans l\'historique.',
    failedToStopTracking: 'Échec de l\'arrêt du suivi. Veuillez réessayer.',
    dataMigrationCompleted: 'Migration des données terminée avec succès.',
    failedToMigrateData: 'Échec de la migration des données. Veuillez réessayer.',
    trackingDataCleared: 'Données de suivi effacées.',
    failedToClearData: 'Échec de l\'effacement des données.',
    tripDeleted: 'Voyage Supprimé',
    tripRemovedFromHistory: 'Le voyage a été supprimé de votre historique.',
    failedToDeleteTrip: 'Échec de la suppression du voyage.',
    failedToLoadSettings: 'Échec du chargement des paramètres',
    failedToSaveThemePreference: 'Échec de la sauvegarde de la préférence de thème',
    failedToSaveLanguagePreference: 'Échec de la sauvegarde de la préférence de langue',
    
    // Development/Debug
    migrateTripsHistory: 'Migrer l\'Historique des Voyages (Dev)',
    clearTrackingData: 'Effacer les Données de Suivi (Dev)',
    
    // Info Text
    appDescription: 'Cette application suit automatiquement votre localisation pour détecter quand vous entrez ou sortez de l\'espace Schengen.',
    schengenRuleExplanation: 'Vous pouvez rester dans l\'espace Schengen jusqu\'à 90 jours dans toute période de 180 jours.',
  },
  
  de: {
    // App Info
    appName: 'Schengen Rechner',
    
    // Common UI Elements
    back: '← Zurück',
    cancel: 'Abbrechen',
    confirm: 'Bestätigen',
    delete: 'Löschen',
    save: 'Speichern',
    settings: 'Einstellungen',
    error: 'Fehler',
    success: 'Erfolg',
    loading: 'Laden',
    unknown: 'Unbekannt',
    
    // Main Screen
    schengenCalculator: 'Schengen Rechner',
    status: 'Status',
    activeTracking: 'Aktive Verfolgung',
    inactive: 'Inaktiv',
    daysUntilPeriodEnds: 'Tage bis zum Ende der 180-Tage-Periode',
    daysUsed: 'Verwendete Tage',
    daysLeft: 'Verbleibende Tage',
    entries: 'Einreisen',
    exits: 'Ausreisen',
    startTracking: 'Verfolgung Starten',
    stopTracking: 'Verfolgung Stoppen',
    viewTripHistory: 'Reiseverlauf Anzeigen',
    entryExitHistory: 'Ein-/Ausreise-Verlauf',
    entry: 'Einreise',
    exit: 'Ausreise',
    
    // Trip History Screen
    tripHistory: 'Reiseverlauf',
    noTripHistoryYet: 'Noch kein Reiseverlauf vorhanden',
    completeTripToSeeHistory: 'Schließen Sie eine Tracking-Sitzung ab, um Ihre Reisen hier zu sehen',
    trip: 'Reise',
    days: 'Tage',
    from: 'Von',
    to: 'Bis',
    schengenDays: 'Schengen-Tage',
    countriesVisited: 'Besuchte Länder',
    tapForDetails: 'Tippen für Details',
    swipeLeftToDelete: 'Nach links wischen, um Löschen-Button anzuzeigen',
    
    // Trip Details Modal
    tripDetails: 'Reisedetails',
    tripOverview: 'Reiseübersicht',
    duration: 'Dauer',
    startDate: 'Startdatum',
    endDate: 'Enddatum',
    totalEntries: 'Gesamte Einreisen',
    entryExitLog: 'Ein-/Ausreise-Protokoll',
    noEntryExitData: 'Keine Ein-/Ausreisedaten verfügbar',
    stillInCountry: 'Noch im Land',
    
    // Settings Screen
    theme: 'Design',
    language: 'Sprache',
    auto: 'Automatisch',
    light: 'Hell',
    dark: 'Dunkel',
    followSystemTheme: 'System-Design folgen',
    alwaysUseLightTheme: 'Immer helles Design verwenden',
    alwaysUseDarkTheme: 'Immer dunkles Design verwenden',
    settingsAutomaticallySaved: 'Einstellungen werden automatisch gespeichert. Design-Änderungen werden sofort wirksam, wenn von Ihrem Gerät unterstützt.',
    loadingSettings: 'Einstellungen Laden...',
    
    // Alert Messages
    permissionRequired: 'Berechtigung Erforderlich',
    locationPermissionRequired: 'Standortberechtigung ist erforderlich, um Ihre Reisen zu verfolgen.',
    trackingStarted: 'Verfolgung Gestartet',
    yourTripIsBeingTracked: 'Ihre Reise wird jetzt verfolgt.',
    failedToStartTracking: 'Verfolgung konnte nicht gestartet werden. Bitte versuchen Sie es erneut.',
    stopTrackingTitle: 'Verfolgung Stoppen',
    stopTrackingMessage: 'Sind Sie sicher, dass Sie die Verfolgung dieser Reise stoppen möchten?',
    stop: 'Stoppen',
    trackingStopped: 'Verfolgung Gestoppt',
    tripSavedToHistory: 'Ihre Reise wurde im Verlauf gespeichert.',
    failedToStopTracking: 'Verfolgung konnte nicht gestoppt werden. Bitte versuchen Sie es erneut.',
    dataMigrationCompleted: 'Datenmigration erfolgreich abgeschlossen.',
    failedToMigrateData: 'Datenmigration fehlgeschlagen. Bitte versuchen Sie es erneut.',
    trackingDataCleared: 'Verfolgungsdaten gelöscht.',
    failedToClearData: 'Daten konnten nicht gelöscht werden.',
    tripDeleted: 'Reise Gelöscht',
    tripRemovedFromHistory: 'Die Reise wurde aus Ihrem Verlauf entfernt.',
    failedToDeleteTrip: 'Reise konnte nicht gelöscht werden.',
    failedToLoadSettings: 'Einstellungen konnten nicht geladen werden',
    failedToSaveThemePreference: 'Design-Einstellung konnte nicht gespeichert werden',
    failedToSaveLanguagePreference: 'Sprach-Einstellung konnte nicht gespeichert werden',
    
    // Development/Debug
    migrateTripsHistory: 'Reiseverlauf Migrieren (Dev)',
    clearTrackingData: 'Verfolgungsdaten Löschen (Dev)',
    
    // Info Text
    appDescription: 'Diese App verfolgt automatisch Ihren Standort, um zu erkennen, wann Sie den Schengen-Raum betreten oder verlassen.',
    schengenRuleExplanation: 'Sie können bis zu 90 Tage innerhalb eines beliebigen 180-Tage-Zeitraums im Schengen-Raum bleiben.',
  },
  
  it: {
    // App Info
    appName: 'Calcolatore Schengen',
    
    // Common UI Elements
    back: '← Indietro',
    cancel: 'Annulla',
    confirm: 'Conferma',
    delete: 'Elimina',
    save: 'Salva',
    settings: 'Impostazioni',
    error: 'Errore',
    success: 'Successo',
    loading: 'Caricamento',
    unknown: 'Sconosciuto',
    
    // Main Screen
    schengenCalculator: 'Calcolatore Schengen',
    status: 'Stato',
    activeTracking: 'Tracciamento Attivo',
    inactive: 'Inattivo',
    daysUntilPeriodEnds: 'Giorni fino alla fine del periodo di 180 giorni',
    daysUsed: 'Giorni Utilizzati',
    daysLeft: 'Giorni Rimasti',
    entries: 'Ingressi',
    exits: 'Uscite',
    startTracking: 'Inizia Tracciamento',
    stopTracking: 'Ferma Tracciamento',
    viewTripHistory: 'Visualizza Cronologia Viaggi',
    entryExitHistory: 'Cronologia Ingressi/Uscite',
    entry: 'Ingresso',
    exit: 'Uscita',
    
    // Trip History Screen
    tripHistory: 'Cronologia Viaggi',
    noTripHistoryYet: 'Nessuna cronologia viaggi ancora',
    completeTripToSeeHistory: 'Completa una sessione di tracciamento per vedere i tuoi viaggi qui',
    trip: 'Viaggio',
    days: 'giorni',
    from: 'Da',
    to: 'A',
    schengenDays: 'Giorni Schengen',
    countriesVisited: 'Paesi Visitati',
    tapForDetails: 'Tocca per i dettagli',
    swipeLeftToDelete: 'Scorri a sinistra per rivelare il pulsante elimina',
    
    // Trip Details Modal
    tripDetails: 'Dettagli Viaggio',
    tripOverview: 'Panoramica Viaggio',
    duration: 'Durata',
    startDate: 'Data di Inizio',
    endDate: 'Data di Fine',
    totalEntries: 'Ingressi Totali',
    entryExitLog: 'Registro Ingressi/Uscite',
    noEntryExitData: 'Nessun dato di ingresso/uscita disponibile',
    stillInCountry: 'Ancora nel paese',
    
    // Settings Screen
    theme: 'Tema',
    language: 'Lingua',
    auto: 'Auto',
    light: 'Chiaro',
    dark: 'Scuro',
    followSystemTheme: 'Segui tema del sistema',
    alwaysUseLightTheme: 'Usa sempre tema chiaro',
    alwaysUseDarkTheme: 'Usa sempre tema scuro',
    settingsAutomaticallySaved: 'Le impostazioni vengono salvate automaticamente. I cambiamenti di tema avranno effetto immediatamente quando supportati dal tuo dispositivo.',
    loadingSettings: 'Caricamento Impostazioni...',
    
    // Alert Messages
    permissionRequired: 'Permesso Richiesto',
    locationPermissionRequired: 'È richiesto il permesso di localizzazione per tracciare i tuoi viaggi.',
    trackingStarted: 'Tracciamento Iniziato',
    yourTripIsBeingTracked: 'Il tuo viaggio è ora tracciato.',
    failedToStartTracking: 'Impossibile avviare il tracciamento. Riprova.',
    stopTrackingTitle: 'Ferma Tracciamento',
    stopTrackingMessage: 'Sei sicuro di voler fermare il tracciamento di questo viaggio?',
    stop: 'Ferma',
    trackingStopped: 'Tracciamento Fermato',
    tripSavedToHistory: 'Il tuo viaggio è stato salvato nella cronologia.',
    failedToStopTracking: 'Impossibile fermare il tracciamento. Riprova.',
    dataMigrationCompleted: 'Migrazione dati completata con successo.',
    failedToMigrateData: 'Migrazione dati fallita. Riprova.',
    trackingDataCleared: 'Dati di tracciamento cancellati.',
    failedToClearData: 'Impossibile cancellare i dati.',
    tripDeleted: 'Viaggio Eliminato',
    tripRemovedFromHistory: 'Il viaggio è stato rimosso dalla tua cronologia.',
    failedToDeleteTrip: 'Impossibile eliminare il viaggio.',
    failedToLoadSettings: 'Impossibile caricare le impostazioni',
    failedToSaveThemePreference: 'Impossibile salvare la preferenza del tema',
    failedToSaveLanguagePreference: 'Impossibile salvare la preferenza della lingua',
    
    // Development/Debug
    migrateTripsHistory: 'Migra Cronologia Viaggi (Dev)',
    clearTrackingData: 'Cancella Dati Tracciamento (Dev)',
    
    // Info Text
    appDescription: 'Questa app traccia automaticamente la tua posizione per rilevare quando entri o esci dall\'area Schengen.',
    schengenRuleExplanation: 'Puoi rimanere nell\'area Schengen fino a 90 giorni entro qualsiasi periodo di 180 giorni.',
  },
};

// Function to get language strings based on current language preference
export function getLanguageStrings(language: LanguagePreference): LanguageStrings {
  return LANGUAGE_DATA[language] || LANGUAGE_DATA.en;
}

// Function to get a specific translated string
export function t(key: keyof LanguageStrings, language: LanguagePreference): string {
  const strings = getLanguageStrings(language);
  return strings[key] || LANGUAGE_DATA.en[key] || key;
}

// Re-export language preference type for convenience
export type { LanguagePreference };
