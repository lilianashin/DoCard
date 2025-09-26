import React, { useEffect } from 'react';
import { Platform, View } from 'react-native';
import RootNavigator from './src/navigation/RootNavigator';
import { DecksProvider } from './src/state/DecksContext';

export default function App() {
    useEffect(() => {
        if (Platform.OS === 'web') {
            document.title = 'DoCard – Image Flashcards';
            // Belt + suspenders: make sure the page itself allows scrolling
            try {
                document.documentElement.style.height = '100%';
                document.body.style.height = '100%';
                document.body.style.overflow = 'auto';
                const root = document.getElementById('root');
                if (root) {
                    root.style.display = 'flex';
                    root.style.height = '100%';
                    root.style.minHeight = '0';
                }
            } catch {}
        }
    }, []);

    // KEY: minHeight: 0 lets children become the scroll container
    return (
        <DecksProvider>
            <View style={{ flex: 1, minHeight: 0 }}>
                <RootNavigator />
            </View>
        </DecksProvider>
    );
}
