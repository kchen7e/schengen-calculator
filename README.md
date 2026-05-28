<p align="center">
  <img src="docs/hero.png" alt="Schengen90" width="300">
</p>

# Schengen90

Track your Schengen Area visits and stay within the 90/180-day rule.

[中文](README_CN.md)

## How It Works

Schengen90 uses your device's **operating system location services** to detect border crossings. You don't need to manually log entries and exits — the OS notifies the app when you change countries, and Schengen90 records the transition.

### Tracking Mechanism

| Layer | What It Does |
|---|---|
| **iOS / Android location services** | Detects significant location changes in the background using minimal battery |
| **Background task** (`expo-task-manager`) | Receives OS location events even when the app is closed |
| **Geofencing** | Checks coordinates against polygon boundaries of all 29 Schengen countries |
| **Calendar-day calculation** | Counts each UTC calendar day you're present inside the zone using set-based deduplication |

This means the app can detect when you fly from London to Paris, or drive from Switzerland to Italy, and record the Schengen entry or country change automatically.

### The 90/180 Rule

The Schengen Area allows non-EU visitors to stay for **90 days within any rolling 180-day period**. The app calculates this by:

1. Collecting all your Schengen country records across all trips
2. Clamping each record to the 180-day window (partial trips are counted correctly)
3. Using a Set to deduplicate calendar days — being in two Schengen countries on the same day still counts as one day
4. Subtracting from 90 to show your remaining allowance

### Trip vs. Index

- **Index screen** — Your legal dashboard. Shows entries, exits, days used, and days remaining across the rolling 180-day window. This is what matters for border control.
- **Trip history** — A souvenir log. Each "start tracking" / "stop tracking" cycle creates a trip with country-level records inside.

## Screenshots

| | |
|---|---|
| ![Home screen](docs/home_screen_tracking_en.png) | ![Trip history](docs/trip_history_tracking_en.png) |
| *Home screen (active tracking)* | *Trip history (active tracking)* |
| ![Home (CN)](docs/home_screen_cn.png) | ![Trip detail (CN)](docs/trip_detail_cn.png) |
| *Home screen (中文)* | *Trip details* |
| ![Settings (CN)](docs/settings_cn.png) | ![Language picker](docs/language_menu.png) |
| *Settings* | *Language selection* |

## Features

- **Automatic border detection** — GPS + geofencing, no manual input needed
- **Background tracking** — Records entries and exits even when the app is closed
- **90/180 calculator** — Rolling window with calendar-day deduplication
- **Multi-language** — English, 中文, हिन्दी, Türkçe, العربية
- **Dark mode** — Follows system theme or manual light/dark
- **Trip history** — Swipe-to-delete, tap for country-level detail
- **Privacy-first** — All data stays on-device

## Supported Countries

All 29 Schengen member states: Austria, Belgium, Bulgaria, Croatia, Czech Republic, Denmark, Estonia, Finland, France, Germany, Greece, Hungary, Iceland, Italy, Latvia, Liechtenstein, Lithuania, Luxembourg, Malta, Netherlands, Norway, Poland, Portugal, Romania, Slovakia, Slovenia, Spain, Sweden, Switzerland.

## Development

```bash
# Install dependencies
npm install

# Run on iOS simulator
npx expo run:ios

# Seed test trip data
node scripts/seedTestTrips.mjs

# Set simulator location for testing
xcrun simctl location booted set 48.8566,2.3522  # Paris
```

## Tech Stack

React Native (Expo), TypeScript, expo-location, expo-task-manager, AsyncStorage.
