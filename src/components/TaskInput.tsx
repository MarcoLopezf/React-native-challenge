import React, { useState } from 'react';
import { Platform, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { COLORS } from '../constants/colors';

interface TaskInputProps {
    onAddTask: (description: string) => void;
}


const TaskInput = ({ onAddTask }: TaskInputProps): React.JSX.Element => {
    const [inputValue, setInputValue] = useState<string>('');

    const handleAddTask = (): void => {
        const trimmed = inputValue.trim();
        if (trimmed.length === 0) return;

        onAddTask(trimmed);
        setInputValue('');
    };

    return (
        <View style={styles.container}>
            <View style={styles.row}>
                <TextInput
                    style={styles.input}
                    placeholder="Enter a new task..."
                    placeholderTextColor="#9CA3AF"
                    value={inputValue}
                    onChangeText={setInputValue}
                    onSubmitEditing={handleAddTask}
                    returnKeyType="done"
                />
                <TouchableOpacity style={styles.button} onPress={handleAddTask}>
                    <Text style={styles.buttonText}>Add</Text>
                </TouchableOpacity>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        backgroundColor: COLORS.surface,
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
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    input: {
        flex: 1,
        backgroundColor: COLORS.surface,
        borderWidth: 1,
        borderColor: COLORS.border,
        borderRadius: 12,
        paddingVertical: 14,
        paddingHorizontal: 14,
        fontSize: 16,
    },
    button: {
        backgroundColor: COLORS.primary,
        borderRadius: 12,
        paddingVertical: 14,
        paddingHorizontal: 20,
    },
    buttonText: {
        color: COLORS.surface,
        fontSize: 16,
        fontWeight: 'bold',
    },
});

export default TaskInput;
