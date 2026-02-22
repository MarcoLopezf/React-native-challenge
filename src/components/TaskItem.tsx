import React from 'react';
import { Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Task } from '../types/task';
import { COLORS } from '../constants/colors';

interface TaskItemProps {
    task: Task;
    onComplete: (id: string) => void;
    onDelete: (id: string) => void;
    onPress?: (id: string) => void;
}

// React.memo is a higher-order component that memoizes the rendered output.
// It does a shallow comparison of props — if none of them changed, React skips
// re-rendering this component entirely. This is especially important in lists
// where the parent re-renders but individual items haven't changed.
const TaskItem = React.memo(({ task, onComplete, onDelete, onPress }: TaskItemProps): React.JSX.Element => {
    return (
        <TouchableOpacity
            style={styles.card}
            onPress={onPress ? () => onPress(task.id) : undefined}
            // Disable touch feedback when no onPress handler is provided
            activeOpacity={onPress ? 0.7 : 1}
        >
            {/* Conditional style array: applies line-through when task is completed */}
            <Text
                style={[
                    styles.description,
                    task.completed && styles.descriptionCompleted,
                ]}
            >
                {task.description}
            </Text>

            <View style={styles.actions}>
                <TouchableOpacity
                    style={[styles.actionButton, styles.completeButton]}
                    onPress={() => onComplete(task.id)}
                >
                    <Text style={styles.buttonText}>
                        {task.completed ? 'Undo' : 'Complete'}
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={[styles.actionButton, styles.deleteButton]}
                    onPress={() => onDelete(task.id)}
                >
                    <Text style={styles.buttonText}>Delete</Text>
                </TouchableOpacity>
            </View>
        </TouchableOpacity>
    );
});

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: COLORS.surface,
        borderRadius: 12,
        marginHorizontal: 16,
        marginVertical: 6,
        padding: 16,
        ...Platform.select({
            ios: {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 1 },
                shadowOpacity: 0.1,
                shadowRadius: 3,
            },
            android: {
                elevation: 2,
            },
        }),
    },
    description: {
        flex: 1,
        fontSize: 16,
        color: COLORS.textPrimary,
    },
    descriptionCompleted: {
        textDecorationLine: 'line-through',
        color: COLORS.textSecondary,
    },
    actions: {
        flexDirection: 'row',
        gap: 8,
    },
    actionButton: {
        borderRadius: 8,
        paddingVertical: 8,
        paddingHorizontal: 12,
    },
    completeButton: {
        backgroundColor: COLORS.success,
    },
    deleteButton: {
        backgroundColor: COLORS.danger,
    },
    buttonText: {
        color: COLORS.surface,
        fontSize: 13,
        fontWeight: '600',
    },
});

export default TaskItem;
