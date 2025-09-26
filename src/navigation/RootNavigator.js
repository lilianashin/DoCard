import * as React from 'react';
import { Platform, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { enableScreens } from 'react-native-screens';

import HomeScreen from '../screens/HomeScreen';
import DeckScreen from '../screens/DeckScreen';
import StudyScreen from '../screens/StudyScreen';
import ResultsScreen from '../screens/ResultsScreen';
import EditCardScreen from '../screens/EditCardScreen';

// CRITICAL FIX: react-native-screens causes focus/aria/overlay layers on web.
// Disable it on web to unblock scrolling and wheel events.
if (Platform.OS === 'web') {
    try {
        enableScreens(false);
    } catch {}
} else {
    // keep the perf win on native
    try {
        enableScreens(true);
    } catch {}
}

const Stack = createStackNavigator();

export default function RootNavigator() {
    return (
        <NavigationContainer>
            {/* KEY: give the navigator a flex parent that can shrink */}
            <View style={{ flex: 1, minHeight: 0 }}>
                <Stack.Navigator
                    initialRouteName="Home"
                    // CRITICAL FIX: don't detach/hide inactive screens on web (those hidden layers trap focus/wheel)
                    detachInactiveScreens={Platform.OS !== 'web' ? true : false}
                    screenOptions={{
                        headerTitleAlign: 'center',
                        // KEY: allow each screen to shrink so FlatList can own the scroll
                        contentStyle: { flex: 1, minHeight: 0 },
                    }}
                >
                    <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'My Flashcards' }} />
                    <Stack.Screen name="Deck" component={DeckScreen} options={{ title: 'Deck' }} />
                    <Stack.Screen name="Study" component={StudyScreen} options={{ title: 'Study' }} />
                    <Stack.Screen name="Results" component={ResultsScreen} options={{ title: 'Results' }} />
                    <Stack.Screen name="EditCard" component={EditCardScreen} options={{ title: 'Edit Card' }} />
                </Stack.Navigator>
            </View>
        </NavigationContainer>
    );
}
