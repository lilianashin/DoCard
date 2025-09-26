import React, { useMemo, useState } from 'react';
import { View, Text, Platform, Alert, FlatList, Pressable } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useDecks } from '../state/DecksContext';
import { bs } from '../ui/colors';
import { Card, Button, Input, Badge, Progress, SectionHeader, OutlineButton } from '../ui/components';
import setHead from '../web/seo';

export default function HomeScreen({ navigation }) {
    const { decks, ready, addDeck, deleteDeck } = useDecks();
    const [title, setTitle] = useState('');
    const [query, setQuery] = useState('');

    useFocusEffect(
        React.useCallback(() => {
            if (Platform.OS === 'web') {
                document.title = 'DoCard – My Flashcards';
                setHead({ title: 'DoCard – Home', description: 'Browse decks, see totals and your average score.' });
            }
        }, [])
    );

    const { totalDecks, totalCards, avgScore } = useMemo(() => {
        const totalDecks = decks.length;
        const totalCards = decks.reduce((s, d) => s + (d.cards?.length || d.count || 0), 0);
        const scored = decks.filter(d => d.lastScore?.pct !== undefined);
        const avgScore = scored.length
            ? Math.round(scored.reduce((s, d) => s + (d.lastScore?.pct || 0), 0) / scored.length)
            : null;
        return { totalDecks, totalCards, avgScore };
    }, [decks]);

    const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        if (!q) return decks;
        return decks.filter(d => d.title.toLowerCase().includes(q));
    }, [decks, query]);

    if (!ready) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: bs.bg }}>
                <Text>Loading…</Text>
            </View>
        );
    }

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

    // KEY: screen root must allow its child to be the scroll container
    return (
        <View style={{ flex: 1, minHeight: 0, backgroundColor: bs.bg }}>
            <FlatList
                data={filtered}
                keyExtractor={d => d.id}
                style={{ flex: 1, minHeight: 0 }}          // KEY
                contentContainerStyle={{
                    paddingHorizontal: 16,
                    paddingBottom: 48,
                    paddingTop: 16,
                    flexGrow: 1,                              // helps with short content
                }}
                showsVerticalScrollIndicator
                ListHeaderComponent={
                    <View>
                        <Card style={{ borderRadius: 20, backgroundColor: '#343a40', borderColor: '#343a40' }}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Text style={{ color: '#fff', fontWeight: '800', fontSize: 18 }}>My Flashcards</Text>
                                <Text style={{ color: '#fff', opacity: 0.9 }}></Text>
                            </View>
                        </Card>

                        <View style={{ marginTop: 12 }}>
                            <Input placeholder="Search decks..." value={query} onChangeText={setQuery} />
                        </View>

                        <View style={{ flexDirection: 'row', marginTop: 10 }}>
                            <Input
                                placeholder="New deck title"
                                value={title}
                                onChangeText={setTitle}
                                style={{ flex: 1, marginRight: 8 }}
                            />
                            <Button
                                title="Create"
                                onPress={() => {
                                    const t = title.trim();
                                    if (t) {
                                        addDeck(t);
                                        setTitle('');
                                    }
                                }}
                                style={{ paddingHorizontal: 16 }}
                            />
                        </View>

                        <Card style={{ marginTop: 14 }}>
                            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                                <View style={{ alignItems: 'center', flex: 1 }}>
                                    <Text style={{ fontSize: 18, fontWeight: '900', color: bs.text }}>{totalCards}</Text>
                                    <Text style={{ color: bs.muted, fontSize: 12 }}>Total Cards</Text>
                                </View>
                                <View style={{ alignItems: 'center', flex: 1 }}>
                                    <Text style={{ fontSize: 18, fontWeight: '900', color: bs.text }}>{totalDecks}</Text>
                                    <Text style={{ color: bs.muted, fontSize: 12 }}>Decks</Text>
                                </View>
                                <View style={{ alignItems: 'center', flex: 1 }}>
                                    <Text style={{ fontSize: 18, fontWeight: '900', color: bs.text }}>
                                        {avgScore !== null ? `${avgScore}%` : '—'}
                                    </Text>
                                    <Text style={{ color: bs.muted, fontSize: 12 }}>Avg Score</Text>
                                </View>
                            </View>
                        </Card>

                        <SectionHeader title={`Your Study Decks (${filtered.length})`} />
                    </View>
                }
                ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
                renderItem={({ item }) => {
                    const pct = item.lastScore?.pct ?? null;
                    const count = item.cards?.length ?? item.count ?? 0;
                    const badgeVariant = pct === null ? 'secondary' : pct >= 80 ? 'success' : pct >= 60 ? 'warning' : 'danger';

                    return (
                        <Card>
                            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                <Pressable
                                    onPress={() => navigation.navigate('Deck', { deckId: item.id, title: item.title })}
                                    style={{ flex: 1, paddingRight: 8 }}
                                >
                                    <Text style={{ fontSize: 16, fontWeight: '700', color: bs.text }}>{item.title}</Text>
                                    <Text style={{ color: bs.muted, marginTop: 2, fontSize: 12 }}>
                                        {count} cards • {pct !== null ? 'avg. score' : 'new'}
                                    </Text>
                                    <Progress value={pct ?? 0} style={{ marginTop: 8 }} />
                                </Pressable>

                                <OutlineButton
                                    title="Delete"
                                    onPress={() =>
                                        confirmDelete('Delete this deck? All cards will be removed. This cannot be undone.', () =>
                                            deleteDeck(item.id)
                                        )
                                    }
                                    style={{ paddingVertical: 6, paddingHorizontal: 10, minWidth: undefined }}
                                    textStyle={{ color: bs.danger, fontWeight: '700' }}
                                />
                            </View>

                            <View style={{ marginTop: 8, flexDirection: 'row', justifyContent: 'flex-end' }}>
                                <Badge variant={badgeVariant}>{pct !== null ? `${pct}%` : 'New'}</Badge>
                            </View>
                        </Card>
                    );
                }}
                ListEmptyComponent={<Text style={{ textAlign: 'center', color: bs.muted }}>No decks match your search.</Text>}
                ListFooterComponent={<View style={{ height: 150 }} />}
                keyboardShouldPersistTaps="handled"
            />
        </View>
    );
}
