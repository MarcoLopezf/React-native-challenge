import React from 'react';
import { FlatList, StyleSheet, Text, View } from 'react-native';
import { Task } from '../types/task';
import TaskItem from './TaskItem';
import { COLORS } from '../constants/colors';

interface TaskListProps {
    tasks: Task[];
    onComplete: (id: string) => void;
    onDelete: (id: string) => void;
    onPress?: (id: string) => void;
}

const TaskList = ({ tasks, onComplete, onDelete, onPress }: TaskListProps): React.JSX.Element => {
    return (
        <View style={styles.container}>
            <FlatList
                data={tasks}
                keyExtractor={(item: Task) => item.id}
                contentContainerStyle={styles.listContent}
                renderItem={({ item }) => (
                    <TaskItem
                        task={item}
                        onComplete={onComplete}
                        onDelete={onDelete}
                        onPress={onPress}
                    />
                )}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Text style={styles.emptyText}>
                            No tasks yet. Add one above!
                        </Text>
                    </View>
                }

                removeClippedSubviews={true}
                // maxToRenderPerBatch: how many items to render in each incremental
                // batch. Higher = faster scroll fill, but heavier per frame.
                maxToRenderPerBatch={10}
                // windowSize: the number of viewport-heights to render above and below
                // the visible area. 10 means ~5 screens above + 5 below. Balances
                // memory usage vs. blank-space-while-scrolling.
                windowSize={10}
                // initialNumToRender: how many items to render on first paint.
                // Keeps the initial mount fast by not rendering the full list.
                initialNumToRender={10}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        width: '100%',
    },
    listContent: {
        paddingVertical: 16,
        // Required so ListEmptyComponent can center vertically within the full list height
        flexGrow: 1,
    },
    emptyContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyText: {
        fontSize: 16,
        color: COLORS.textSecondary,
    },
});

export default TaskList;
