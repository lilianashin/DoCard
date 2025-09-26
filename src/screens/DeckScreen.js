import React, { useMemo, useState } from 'react';
import { View, Text, Platform, Alert, FlatList, Pressable } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useDecks } from '../state/DecksContext';
import { bs } from '../ui/colors';
import { Card, Button, Input, SectionHeader, OutlineButton, Badge } from '../ui/components';
import setHead from '../web/seo';

export default function DeckScreen({ route, navigation }) {
    const { deckId } = route.params || {};
    const { decks, deleteDeck, removeCard } = useDecks();
    const deck = useMemo(() => decks.find(d => d.id === deckId), [decks, deckId]);

    const [cardQuery, setCardQuery] = useState('');

    useFocusEffect(
        React.useCallback(() => {
            if (Platform.OS === 'web') {
                const title = deck?.title || 'Deck';
                document.title = `DoCard – ${title}`;
                setHead({ title: `DoCard – ${title}`, description: `Study and edit cards in ${title}.` });
            }
        }, [deck])
    );

    if (!deck) {
        return (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: bs.bg }}>
                <Text>Deck not found.</Text>
            </View>
        );
    }

    const cards = (deck.cards || []).filter(c => {
        const q = cardQuery.trim().toLowerCase();
        if (!q) return true;
        return (c.front || '').toLowerCase().includes(q) || (c.back || '').toLowerCase().includes(q);
    });

    const confirmDelete = (message, onConfirm) => {
        if (Platform.OS === 'web') {
            if (window.confirm(message)) onConfirm();
        } else {
            Alert.alert('Confirm', message, [
                { text: 'Cancel', style: 'cancel' },
                { text: 'Delete', style: 'destructive', onPress: onConfirm },
            ]);
        }
    };

    return (
        // KEY: minHeight: 0 here too
        <View style={{ flex: 1, minHeight: 0, backgroundColor: bs.bg }}>
            <FlatList
                data={cards}
                keyExtractor={c => c.id}
                style={{ flex: 1, minHeight: 0 }}            // KEY
                contentContainerStyle={{
                    paddingHorizontal: 16,
                    paddingBottom: 48,
                    paddingTop: 16,
                    flexGrow: 1,                                // helps with short content
                }}
                showsVerticalScrollIndicator
                ListHeaderComponent={
                    <View>
                        <Card style={{ borderRadius: 20 }}>
                            <Text style={{ fontSize: 20, fontWeight: '800', color: bs.text }}>{deck.title}</Text>
                            <Text style={{ color: bs.muted, marginTop: 4 }}>{cards.length} cards</Text>

                            <View style={{ flexDirection: 'row', marginTop: 12 }}>
                                <Button
                                    title="Start Study"
                                    onPress={() => navigation.navigate('Study', { deckId: deck.id, title: deck.title })}
                                    style={{ flex: 1, marginRight: 8 }}
                                />
                                <OutlineButton
                                    title="Add Card"
                                    onPress={() => navigation.navigate('EditCard', { deckId: deck.id })}
                                    style={{ flex: 1 }}
                                />
                            </View>

                            <OutlineButton
                                title="Delete Deck"
                                onPress={() =>
                                    confirmDelete('Delete this deck? All cards will be removed. This cannot be undone.', () => {
                                        deleteDeck(deck.id);
                                        navigation.goBack();
                                    })
                                }
                                style={{ marginTop: 8 }}
                                textStyle={{ color: bs.danger, fontWeight: '700' }}
                            />
                        </Card>

                        <View style={{ marginTop: 12 }}>
                            <Input placeholder="Search cards…" value={cardQuery} onChangeText={setCardQuery} />
                        </View>

                        <SectionHeader title="Cards" />
                    </View>
                }
                ItemSeparatorComponent={() => <View style={{ height: 8 }} />}
                renderItem={({ item }) => (
                    <Card>
                        <Pressable onPress={() => navigation.navigate('EditCard', { deckId: deck.id, cardId: item.id })} style={{ flex: 1 }}>
                            <Text style={{ fontWeight: '700', color: bs.text, marginBottom: 6 }}>{item.front}</Text>
                            <Text style={{ color: bs.muted }}>{item.back}</Text>
                        </Pressable>

                        <View style={{ marginTop: 10, flexDirection: 'row', alignItems: 'center' }}>
                            <OutlineButton
                                title="Edit"
                                onPress={() => navigation.navigate('EditCard', { deckId: deck.id, cardId: item.id })}
                                style={{ marginRight: 8, paddingVertical: 6, paddingHorizontal: 10 }}
                            />
                            <OutlineButton
                                title="Delete"
                                onPress={() => confirmDelete('Delete this card? This cannot be undone.', () => removeCard(deck.id, item.id))}
                                style={{ paddingVertical: 6, paddingHorizontal: 10 }}
                                textStyle={{ color: bs.danger, fontWeight: '700' }}
                            />
                            <View style={{ flex: 1 }} />
                            <Badge variant="secondary">{item.imageFrontUri || item.imageBackUri ? '📷' : '—'}</Badge>
                        </View>
                    </Card>
                )}
                ListEmptyComponent={<Text style={{ textAlign: 'center', color: bs.muted }}>No cards yet.</Text>}
                ListFooterComponent={<View style={{ height: 150 }} />}
                keyboardShouldPersistTaps="handled"
            />
        </View>
    );
}
