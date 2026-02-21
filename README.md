# Task Manager

A clean, minimal task management app built with React Native and Expo, using TypeScript and modern React patterns.

## Features

- **Add tasks** — type a description and tap "Add" to create a new task
- **Complete / Undo** — mark tasks as done (visual strikethrough) or undo the action
- **Delete tasks** — remove tasks you no longer need
- **Visual distinction** — completed tasks are visually de-emphasised with a line-through and lighter text color

## Tech Stack

| Technology | Purpose |
|---|---|
| React Native | Cross-platform mobile UI framework |
| Expo | Managed workflow, development tooling, and build system |
| TypeScript | Static typing across the entire codebase |
| React Hooks | `useState` for state, custom `useTasks` hook for logic encapsulation |

## Project Structure

```
TaskManager/
├── App.tsx                        # Root component — layout and composition
├── package.json                   # Dependencies and scripts
├── tsconfig.json                  # TypeScript configuration
└── src/
    ├── components/
    │   ├── TaskInput.tsx           # Text input + "Add" button for new tasks
    │   ├── TaskItem.tsx            # Single task card with Complete/Delete actions
    │   └── TaskList.tsx            # Scrollable FlatList of TaskItem components
    ├── hooks/
    │   └── useTasks.ts            # Custom hook: task state + add/complete/delete handlers
    └── types/
        └── task.ts                # Task interface definition
```

## Getting Started

### Prerequisites

- **Node.js** 18+ ([download](https://nodejs.org/))
- **Expo CLI** (installed automatically via `npx`)
- **Expo Go** app on your phone ([iOS](https://apps.apple.com/app/expo-go/id982107779) / [Android](https://play.google.com/store/apps/details?id=host.exp.exponent)) — or an iOS/Android simulator

### Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd TaskManager

# 2. Install dependencies
npm install

# 3. Start the development server
npx expo start
```

### Running the app

- **Expo Go (physical device):** Scan the QR code shown in the terminal with your phone's camera (iOS) or the Expo Go app (Android).
- **iOS Simulator:** Press `i` in the terminal after `npx expo start`.
- **Android Emulator:** Press `a` in the terminal after `npx expo start`.
- **Web browser:** Press `w` in the terminal after `npx expo start`.

## Architecture Decisions

All task state logic (`useState`, add/complete/delete handlers) is extracted into a custom `useTasks` hook rather than living directly in `App.tsx`. This follows the single-responsibility principle: `App.tsx` handles layout and composition while `useTasks` owns the data layer, making each concern independently testable and reusable. Every state update uses the functional updater pattern (`prev => ...`) combined with immutable operations (`spread`, `map`, `filter`) to avoid stale-closure bugs and ensure React properly detects changes for re-rendering. The component tree is intentionally shallow — `App` → `TaskInput` + `TaskList` → `TaskItem` — so that props flow in a single direction and each component has a clearly scoped responsibility.

## Third-Party Libraries

This project uses only the default dependencies provided by the Expo blank TypeScript template. No additional third-party libraries were installed.

| Library | Version | Purpose |
|---|---|---|
| `expo` | ~54.0.33 | Managed workflow and development tooling |
| `expo-status-bar` | ~3.0.9 | Status bar configuration |
| `react` | 19.1.0 | UI rendering library |
| `react-native` | 0.81.5 | Cross-platform mobile framework |
| `typescript` | ~5.9.2 | Static type checking (dev) |
| `@types/react` | ~19.1.0 | React type definitions (dev) |
