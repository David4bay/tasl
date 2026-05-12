# TaskApp — React Native Project

A service marketplace mobile app (similar to TaskRabbit/Fiverr for Nigerian service providers) built with React Native + Expo.

## Screens Implemented

| Screen | Description |
|--------|-------------|
| **Home - Skeleton** | Shimmer loading state on first load |
| **Home** | Header, search bar, categories grid, featured providers |
| **Search** | Search with popular services + recent searches |
| **Search Active** | Active input state with yellow highlight |
| **Search Term** | Results showing matching suggestions |
| **Search Result** | Provider cards with ratings, location, View Profile button |
| **Filter** | Rating, price range, distance, verification status filters |
| **Profile / About** | Provider bio, skills, verifications |
| **Profile / Photos** | Photo grid |
| **Profile / Reviews** | Star-rated review list |
| **Profile / Availability** | Working hours/days |
| **Price List** | Bottom sheet modal with service pricing |
| **My Jobs** | Placeholder tab |
| **Messages** | Placeholder tab |
| **Profile/Account** | User profile menu |

## Design Tokens

| Token | Value |
|-------|-------|
| Primary | `#1A3C2E` (dark green) |
| Accent | `#F5A623` (gold/yellow) |
| Background | `#FFFFFF` |
| Text Primary | `#1A1A1A` |

## Setup

### Prerequisites
- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- Expo Go app on your phone (iOS/Android)

### Install & Run

```bash
npm install
npm install expo-asset
npx expo start
```

Scan the QR code with **Expo Go** (Android) or the Camera app (iOS).

### Run on specific platform
```bash
npx expo start --android   # Android emulator
npx expo start --ios       # iOS simulator (Mac only)
npx expo start --web       # Web browser (limited RN support)
```

## Navigation Flow

```
TabBar
├── Home
│   ├── Search (tap search bar)
│   │   └── SearchResult (submit query)
│   │       ├── Filter (tap filter icon)
│   │       └── Profile (tap View Profile)
│   │           ├── About tab
│   │           ├── Photos tab
│   │           ├── Reviews tab
│   │           ├── Availability tab
│   │           └── Price List (modal, tap "See Price List")
├── My Jobs
├── [+] Center Button
├── Messages
└── Profile
```

## Key Features

- **Skeleton Loaders** — Home and Search Results show animated shimmer skeletons while "loading" (1.2–1.8s simulated delay)
- **Green Circle Tab Bar** — Custom tab bar with elevated green `+` center button
- **Active Tab Highlight** — Green top indicator bar + bold label for active tab
- **Provider Profiles** — Tabbed interface (About / Photos / Reviews / Availability)
- **Price List Modal** — Slides up as bottom sheet
- **Filter Screen** — Radio-button style filters for rating, price, distance, verification
- **Search Flow** — Idle → Active (yellow highlight) → Results with clear button
- **Provider Avatars** — Color-coded initials with online indicator dot

## Project Structure

```
TaskApp/
├── App.js                          # Entry point
├── src/
│   ├── data/
│   │   └── staticData.js           # All static data + color tokens
│   ├── navigation/
│   │   └── AppNavigator.js         # Tab + Stack navigators
│   ├── components/
│   │   ├── CustomTabBar.js         # Custom tab bar with green center button
│   │   ├── SharedComponents.js     # StarRating, Badge, ProviderAvatar, cards
│   │   └── SkeletonLoader.js       # Animated shimmer skeleton components
│   └── screens/
│       ├── HomeScreen.js
│       ├── SearchScreen.js
│       ├── SearchResultScreen.js
│       ├── FilterScreen.js
│       ├── ProfileScreen.js        # Tabs: About, Photos, Reviews, Availability
│       ├── MyJobsScreen.js
│       ├── MessagesScreen.js
│       └── AccountScreen.js
└── package.json
```
