import React, { useEffect } from 'react';
import { View, Text, Pressable, Platform } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import setHead from '../web/seo';

export default function ResultsScreen() {
    const navigation = useNavigation();
    const route = useRoute();
    const { deckId, title, total = 0, correct = 0, wrongIds = [] } = route.params || {};
    const pct = total ? Math.round((correct / total) * 100) : 0;

    useEffect(() => {
        navigation.setOptions({ title: 'Results' });
        if (Platform.OS === 'web') {
            setHead({ title: `DoCard – Results${title ? `: ${title}` : ''}`, description: `Score ${pct}% (${correct}/${total}).` });
        }
    }, [navigation, pct, correct, total, title]);

    return (
        <View style={{ flex: 1, padding: 16, alignItems: 'center', justifyContent: 'center', backgroundColor: '#fff' }}>
            <Text style={{ fontSize: 28, fontWeight: '900', marginBottom: 6 }}>{correct} / {total}</Text>
            <Text style={{ fontSize: 22, color: pct >= 75 ? '#2e7d32' : '#e53935', marginBottom: 20 }}>{pct}%</Text>

            <Pressable
                onPress={() => navigation.replace('Study', { deckId, title })}
                style={{ backgroundColor: '#1976d2', padding: 12, borderRadius: 10, minWidth: 220, alignItems: 'center', marginBottom: 10 }}
            >
                <Text style={{ color: '#fff', fontWeight: '700' }}>Study all again</Text>
            </Pressable>

            <Pressable
                onPress={() => navigation.replace('Study', { deckId, title, mode: 'wrong', wrongIds })}
                style={{ backgroundColor: '#455a64', padding: 12, borderRadius: 10, minWidth: 220, alignItems: 'center', marginBottom: 20 }}
            >
                <Text style={{ color: '#fff', fontWeight: '700' }}>Review incorrect ({wrongIds?.length || 0})</Text>
            </Pressable>

            <Pressable
                onPress={() => navigation.popToTop()}
                style={{ backgroundColor: '#6c5ce7', padding: 12, borderRadius: 10, minWidth: 220, alignItems: 'center', marginBottom: 14 }}
            >
                <Text style={{ color: '#fff', fontWeight: '700' }}>Back to Home</Text>
            </Pressable>

            <Pressable onPress={() => navigation.navigate('Deck', { deckId, title })}>
                <Text style={{ color: '#1976d2', fontWeight: '700' }}>Back to deck</Text>
            </Pressable>
        </View>
    );
}
