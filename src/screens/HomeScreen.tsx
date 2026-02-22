import React, { useCallback, useMemo } from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import TaskInput from '../components/TaskInput';
import TaskList from '../components/TaskList';
import useTasks from '../hooks/useTasks';
import { COLORS } from '../constants/colors';
import { HomeScreenProps } from '../navigation/types';

const HomeScreen = ({ navigation }: HomeScreenProps): React.JSX.Element => {
    const { tasks, loading, error, handleAddTask, handleCompleteTask, handleDeleteTask } = useTasks();

    // ----- useCallback -----
    // useCallback memoizes a function so it keeps the same reference between renders.
    // Without it, a new function object is created every render, which would cause
    // child components (even those wrapped in React.memo) to re-render unnecessarily.
    // The dependency array tells React when to create a new function — here [navigation]
    // because the function uses navigation.push.
    const handleTaskPress = useCallback((id: string): void => {
        navigation.push('TaskDetail', { taskId: id });
    }, [navigation]);

    // handleAddTask, handleCompleteTask, handleDeleteTask come from useTasks() and
    // already have stable references because useAppDispatch returns the same dispatch
    // function across renders. We wrap them in useCallback to be explicit and safe —
    // if the hook implementation ever changes, memoization is still guaranteed.
    const stableHandleAddTask = useCallback((description: string): void => {
        handleAddTask(description);
    }, [handleAddTask]);

    const stableHandleCompleteTask = useCallback((id: string): void => {
        handleCompleteTask(id);
    }, [handleCompleteTask]);

    const stableHandleDeleteTask = useCallback((id: string): void => {
        handleDeleteTask(id);
    }, [handleDeleteTask]);

    // ----- useMemo -----
    // useMemo caches a computed value so it's only recalculated when its dependencies
    // change (here, when `tasks` changes). Without it, the count would be recomputed
    // on every render, even if the tasks array hasn't changed.
    const completedCount = useMemo(() => {
        return tasks.filter((t) => t.completed).length;
    }, [tasks]);

    // ----- Loading state -----
    // While the async thunk is fetching from the API, show a spinner instead of
    // the task list. ActivityIndicator is React Native's built-in loading spinner.
    if (loading) {
        return (
            <View style={[styles.screen, styles.centered]}>
                <ActivityIndicator size="large" color="#4F46E5" />
            </View>
        );
    }

    // ----- Error state -----
    // If the fetch failed, display the error message so the user knows what went wrong.
    if (error) {
        return (
            <View style={[styles.screen, styles.centered]}>
                <Text style={styles.errorText}>{error}</Text>
            </View>
        );
    }

    return (
        <View style={styles.screen}>
            <View style={styles.header}>
                <Text style={styles.headerTitle}>Task Manager</Text>
                <Text style={styles.headerSubtitle}>
                    {completedCount} / {tasks.length} tasks completed
                </Text>
            </View>
            <TaskInput onAddTask={stableHandleAddTask} />
            <TaskList
                tasks={tasks}
                onComplete={stableHandleCompleteTask}
                onDelete={stableHandleDeleteTask}
                onPress={handleTaskPress}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    screen: {
        flex: 1,
        backgroundColor: COLORS.background,
    },
    centered: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        backgroundColor: COLORS.primary,
        paddingTop: 60,
        paddingBottom: 20,
        alignItems: 'center',
    },
    headerTitle: {
        color: COLORS.surface,
        fontSize: 24,
        fontWeight: 'bold',
    },
    headerSubtitle: {
        color: COLORS.surface,
        fontSize: 14,
        marginTop: 4,
    },
    errorText: {
        fontSize: 16,
        color: '#EF4444',
    },
});

export default HomeScreen;
