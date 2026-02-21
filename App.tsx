import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import TaskInput from './src/components/TaskInput';
import TaskList from './src/components/TaskList';
import useTasks from './src/hooks/useTasks';
import { COLORS } from './src/constants/colors';


const App = (): React.JSX.Element => {
  const { tasks, handleAddTask, handleCompleteTask, handleDeleteTask } = useTasks();

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Task Manager</Text>
      </View>
      <TaskInput onAddTask={handleAddTask} />
      <TaskList
        tasks={tasks}
        onComplete={handleCompleteTask}
        onDelete={handleDeleteTask}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: COLORS.background,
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
});

export default App;
