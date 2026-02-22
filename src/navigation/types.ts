import { NativeStackScreenProps } from '@react-navigation/native-stack';

// Defines the route params for every screen in the stack
export type RootStackParamList = {
  Home: undefined;
  TaskDetail: { taskId: string };
};

export type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;
export type TaskDetailScreenProps = NativeStackScreenProps<RootStackParamList, 'TaskDetail'>;
