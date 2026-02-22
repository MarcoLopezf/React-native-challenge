import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import useTasks from '../hooks/useTasks';
import { COLORS } from '../constants/colors';
import { TaskDetailScreenProps } from '../navigation/types';

const TaskDetailScreen = ({ route, navigation }: TaskDetailScreenProps): React.JSX.Element => {
    const { taskId } = route.params;
    const { tasks, handleCompleteTask, handleDeleteTask } = useTasks();

    const task = tasks.find((t) => t.id === taskId);

    if (!task) {
        return (
            <View style={styles.centered}>
                <Text style={styles.notFoundText}>Task not found</Text>
            </View>
        );
    }

    const handleDelete = (): void => {
        handleDeleteTask(task.id);
        navigation.goBack();
    };

    return (
        <View style={styles.container}>
            <Text style={styles.description}>{task.description}</Text>

            {/* Status badge: green for completed, grey for pending */}
            <View style={[styles.badge, task.completed ? styles.badgeCompleted : styles.badgePending]}>
                <Text style={styles.badgeText}>
                    {task.completed ? 'Completed' : 'Pending'}
                </Text>
            </View>

            <Text style={styles.date}>
                Created: {new Date(task.createdAt).toLocaleDateString()}
            </Text>

            <View style={styles.actions}>
                <TouchableOpacity
                    style={[styles.button, styles.completeButton]}
                    onPress={() => handleCompleteTask(task.id)}
                >
                    <Text style={styles.buttonText}>
                        {task.completed ? 'Undo' : 'Complete'}
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.button, styles.deleteButton]}
                    onPress={handleDelete}
                >
                    <Text style={styles.buttonText}>Delete</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: COLORS.background,
        padding: 24,
        gap: 16,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: COLORS.background,
    },
    notFoundText: {
        fontSize: 18,
        color: COLORS.textSecondary,
    },
    description: {
        fontSize: 22,
        fontWeight: 'bold',
        color: COLORS.textPrimary,
    },
    badge: {
        alignSelf: 'flex-start',
        borderRadius: 12,
        paddingVertical: 6,
        paddingHorizontal: 14,
    },
    badgeCompleted: {
        backgroundColor: COLORS.success,
    },
    badgePending: {
        backgroundColor: COLORS.textSecondary,
    },
    badgeText: {
        color: COLORS.surface,
        fontSize: 14,
        fontWeight: '600',
    },
    date: {
        fontSize: 14,
        color: COLORS.textSecondary,
    },
    actions: {
        flexDirection: 'row',
        gap: 12,
        marginTop: 8,
    },
    button: {
        borderRadius: 12,
        paddingVertical: 14,
        paddingHorizontal: 24,
    },
    completeButton: {
        backgroundColor: COLORS.success,
    },
    deleteButton: {
        backgroundColor: COLORS.danger,
    },
    buttonText: {
        color: COLORS.surface,
        fontSize: 16,
        fontWeight: '600',
    },
});

export default TaskDetailScreen;
