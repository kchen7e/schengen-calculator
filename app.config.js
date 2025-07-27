export default {
  expo: {
    name: "SchengenCalculator",
    slug: "SchengenCalculator", 
    version: "1.0.0",
    orientation: "portrait",
    icon: "./assets/icon.png",
    userInterfaceStyle: "light",
    newArchEnabled: true,
    splash: {
      image: "./assets/splash-icon.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff"
    },
    ios: {
      supportsTablet: true,
      infoPlist: {
        NSLocationAlwaysAndWhenInUseUsageDescription: "This app needs location access to track Schengen area entries and exits automatically.",
        NSLocationWhenInUseUsageDescription: "This app needs location access to track Schengen area entries and exits.",
        UIBackgroundModes: ["location", "background-fetch", "background-processing"]
      }
    },
    android: {
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#ffffff"
      },
      edgeToEdgeEnabled: true,
      permissions: [
        "ACCESS_COARSE_LOCATION",
        "ACCESS_FINE_LOCATION", 
        "ACCESS_BACKGROUND_LOCATION",
        "WAKE_LOCK",
        "RECEIVE_BOOT_COMPLETED"
      ]
    },
    web: {
      favicon: "./assets/favicon.png"
    },
    plugins: [
      [
        "expo-location",
        {
          locationAlwaysAndWhenInUsePermission: "Allow SchengenCalculator to use your location to automatically track Schengen area entries and exits.",
          locationAlwaysPermission: "Allow SchengenCalculator to use your location to automatically track Schengen area entries and exits.",
          locationWhenInUsePermission: "Allow SchengenCalculator to use your location to track Schengen area entries and exits.",
          isIosBackgroundLocationEnabled: true,
          isAndroidBackgroundLocationEnabled: true
        }
      ],
      [
        "expo-notifications",
        {
          icon: "./assets/notification-icon.png",
          color: "#ffffff"
        }
      ]
    ]
  }
};
