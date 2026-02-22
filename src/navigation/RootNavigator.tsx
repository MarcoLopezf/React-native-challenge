import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';
import HomeScreen from '../screens/HomeScreen';
import TaskDetailScreen from '../screens/TaskDetailScreen';

// Typed stack navigator ensures route params are validated at compile time
const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator = (): React.JSX.Element => {
    return (
        <NavigationContainer>
            <Stack.Navigator>
                {/* Home uses our custom header, so the native one is hidden */}
                <Stack.Screen
                    name="Home"
                    component={HomeScreen}
                    options={{ headerShown: false }}
                />
                <Stack.Screen
                    name="TaskDetail"
                    component={TaskDetailScreen}
                    options={{ title: 'Task Detail' }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
};

export default RootNavigator;
