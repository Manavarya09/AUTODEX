# AUTODEX

[![React Native](https://img.shields.io/badge/React_Native-0.76.9-61DAFB?logo=react&logoColor=black)](https://reactnative.dev/)
[![Expo](https://img.shields.io/badge/Expo-52.0.0-000020?logo=expo&logoColor=white)](https://expo.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6.3-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

AUTODEX is a sophisticated mobile application built with React Native and Expo, designed for automotive enthusiasts. It functions as a digital encyclopedia and gaming platform where users can spot, identify, and collect vehicles in real-time using advanced camera integration and geospatial tracking.

## Core Functionality

The platform combines real-world exploration with digital collection mechanics, allowing users to build a "Garage" of vehicles they have encountered. Each vehicle is categorized by rarity and features unique performance statistics for competitive gameplay.

### Key Features

*   **Real-time Car Spotting**: Advanced camera integration with AR (Augmented Reality) overlays for identifying vehicles in the real world.
*   **Geospatial Tracking**: Interactive map powered by `react-native-maps` to locate vehicle "hotspots" and track capture locations.
*   **Collection Management**: A comprehensive garage system for managing captured vehicles, featuring rarity tiers from Common to Holographic.
*   **Competitive Battles**: A strategic battle system where users can pit their collected vehicles against others based on speed, power, and handling stats.
*   **Evolution System**: Mechanics for evolving collected vehicles to enhance their performance metrics and rarity.
*   **Global Events**: Scheduled weekly and city-specific events with unique rewards and limited-edition vehicle spawns.

## System Architecture

The following diagram illustrates the primary user journey and data flow within the application:

```mermaid
graph TD
    A[User Entry] --> B{Authentication}
    B -- New User --> C[Register/Google Auth]
    B -- Returning --> D[Home Dashboard]
    D --> E[Map/GPS Exploration]
    D --> F[Camera/AR Spotting]
    F --> G[Vehicle Identification]
    G --> H[Collection/Garage]
    H --> I[Evolution/Upgrades]
    H --> J[Competitive Battles]
    E --> F
    J --> K[Leaderboards & XP]
```

## Tech Stack

The application leverages a modern mobile development stack to ensure high performance and cross-platform compatibility.

| Category | Technology |
|:---|:---|
| **Framework** | React Native (Expo) |
| **Language** | TypeScript |
| **Navigation** | Expo Router |
| **State Management** | Context API (Auth, Game) |
| **Icons** | Lucide React Native, Ionicons |
| **Animations** | React Native Reanimated |
| **Mapping** | React Native Maps |
| **Styling** | Expo Linear Gradient |

## Directory Structure

```text
AUTODEX/
├── app/                # Expo Router directory (Navigation & Screens)
│   ├── (auth)/         # Authentication flow (Login, Register)
│   ├── (tabs)/         # Main application navigation tabs
│   ├── battle.tsx      # Battle arena interface
│   ├── events.tsx      # Event management screen
│   └── _layout.tsx     # Root layout and providers
├── src/
│   ├── context/        # Global state management (AuthContext, GameContext)
│   ├── utils/          # API services and mock data
│   └── components/     # Reusable UI components
├── assets/             # Images, fonts, and static resources
├── app.json            # Expo configuration
├── package.json        # Project dependencies and scripts
└── tsconfig.json       # TypeScript configuration
```

## Getting Started

### Prerequisites

*   Node.js (LTS version)
*   npm or yarn
*   Expo Go app on your mobile device (available on App Store and Play Store)

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/Manavarya09/AUTODEX.git
    cd AUTODEX
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

### Execution

To launch the development server and run the application:

```bash
npx expo start
```

Scan the provided QR code with the Expo Go app (Android) or the Camera app (iOS) to load the project on your device.

## Performance Metrics

The application utilizes `react-native-reanimated` for 60FPS UI transitions and `expo-camera` for low-latency image processing during spotting sessions.

## License

This project is licensed under the MIT License - see the LICENSE file for details.
