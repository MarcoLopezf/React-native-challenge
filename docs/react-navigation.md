# React Navigation Integration

## Overview

Added Stack Navigator with two screens to enable task detail viewing, fully typed with TypeScript.

## New Dependencies

| Package | Purpose |
|---|---|
| `@react-navigation/native` | Core navigation library |
| `@react-navigation/native-stack` | Native stack navigator |
| `react-native-screens` | Native screen optimizations |
| `react-native-safe-area-context` | Safe area handling |

## Architecture

```
App.tsx
└── TasksProvider       ← React Context for shared task state
    └── RootNavigator
        ├── HomeScreen        ← Original UI (header + input + list)
        └── TaskDetailScreen  ← Description, status badge, date, actions
```

### Shared State via Context

`useTasks()` was refactored from local `useState` to React Context so both screens share the same task list. The hook API is unchanged — `{ tasks, handleAddTask, handleCompleteTask, handleDeleteTask }`.

### Navigation Types

`RootStackParamList` defines the route params:
- **Home** — no params
- **TaskDetail** — `{ taskId: string }`

Screen props (`HomeScreenProps`, `TaskDetailScreenProps`) are derived using `NativeStackScreenProps` for full type safety on `navigation` and `route`.

## New Files

| File | Responsibility |
|---|---|
| `src/navigation/types.ts` | Route param types and screen prop types |
| `src/navigation/RootNavigator.tsx` | Stack navigator wrapped in `NavigationContainer` |
| `src/screens/HomeScreen.tsx` | Main screen — task list with add/complete/delete |
| `src/screens/TaskDetailScreen.tsx` | Detail screen — info, status badge, actions |

## Modified Files

| File | Change |
|---|---|
| `src/hooks/useTasks.tsx` | Refactored to Context + Provider (renamed from `.ts` → `.tsx`) |
| `src/components/TaskItem.tsx` | Added optional `onPress` prop for navigation |
| `src/components/TaskList.tsx` | Passes `onPress` through to each TaskItem |
| `App.tsx` | Renders `<TasksProvider><RootNavigator /></TasksProvider>` only |

## Key Decisions

- **`push` over `navigate`**: `navigation.push('TaskDetail', ...)` creates a new stack entry each time, matching standard product navigation patterns.
- **Header hidden on Home**: We use our own custom indigo header, so the native stack header is disabled for HomeScreen only.
- **Delete + goBack**: On TaskDetailScreen, deleting a task calls `handleDeleteTask` then `navigation.goBack()` to return to the list.
