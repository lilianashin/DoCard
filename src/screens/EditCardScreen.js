import React, { useMemo, useState, useEffect } from 'react';
import { View, Text, TextInput, Pressable, Image, Platform } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import * as ImagePicker from 'expo-image-picker';
import { useDecks } from '../state/DecksContext';
import setHead from '../web/seo';

export default function EditCardScreen() {
    const nav = useNavigation();
    const route = useRoute();
    const { deckId, cardId } = route.params || {};
    const { decks, upsertCard } = useDecks();

    const deck = useMemo(() => decks.find(d => d.id === deckId), [decks, deckId]);
    const existing = useMemo(() => deck?.cards?.find(c => c.id === cardId), [deck, cardId]);

    const [front, setFront] = useState(existing?.front || '');
    const [back, setBack] = useState(existing?.back || '');
    const [imageFrontUri, setImageFrontUri] = useState(existing?.imageFrontUri || '');
    const [imageBackUri, setImageBackUri] = useState(existing?.imageBackUri || '');

    useEffect(() => {
        nav.setOptions({ title: existing ? 'Edit Card' : 'Add Card' });
        if (Platform.OS === 'web') {
            setHead({
                title: `DoCard – ${existing ? 'Edit Card' : 'Add Card'}`,
                description: `Create or edit a flashcard in ${deck?.title || 'deck'}.`,
            });
        }
    }, [existing, deck, nav]);

    if (!deck) {
        return (
            <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                <Text>Deck not found.</Text>
            </View>
        );
    }

    const pickImage = async (which) => {
        const res = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            quality: 0.7,
        });
        if (!res.canceled && res.assets?.[0]?.uri) {
            if (which === 'front') setImageFrontUri(res.assets[0].uri);
            else setImageBackUri(res.assets[0].uri);
        }
    };

    const save = () => {
        if (!front.trim() || !back.trim()) return;
        upsertCard(deck.id, {
            id: existing?.id, // allow update
            front: front.trim(),
            back: back.trim(),
            imageFrontUri: imageFrontUri || undefined,
            imageBackUri: imageBackUri || undefined,
        });
        nav.goBack();
    };

    return (
        <View style={{ flex: 1, padding: 16, backgroundColor: '#fff' }}>
            <Text style={{ fontWeight: '700', marginBottom: 6 }}>Question (front)</Text>
            <TextInput
                value={front}
                onChangeText={setFront}
                placeholder="Enter question…"
                style={{ borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 12 }}
            />

            <Pressable onPress={() => pickImage('front')} style={{ borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, alignItems: 'center', marginBottom: 12 }}>
                <Text>{imageFrontUri ? 'Change front image' : 'Add front image'}</Text>
            </Pressable>
            {imageFrontUri ? <Image source={{ uri: imageFrontUri }} style={{ width: '100%', height: 160, borderRadius: 8, marginBottom: 12 }} /> : null}

            <Text style={{ fontWeight: '700', marginBottom: 6 }}>Answer (back)</Text>
            <TextInput
                value={back}
                onChangeText={setBack}
                placeholder="Enter answer…"
                style={{ borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, marginBottom: 12 }}
            />

            <Pressable onPress={() => pickImage('back')} style={{ borderWidth: 1, borderColor: '#ccc', borderRadius: 8, padding: 10, alignItems: 'center', marginBottom: 12 }}>
                <Text>{imageBackUri ? 'Change back image' : 'Add back image'}</Text>
            </Pressable>
            {imageBackUri ? <Image source={{ uri: imageBackUri }} style={{ width: '100%', height: 160, borderRadius: 8, marginBottom: 12 }} /> : null}

            <Pressable onPress={save} style={{ backgroundColor: '#1976d2', padding: 12, borderRadius: 10, alignItems: 'center' }}>
                <Text style={{ color: '#fff', fontWeight: '700' }}>{existing ? 'Save changes' : 'Save card'}</Text>
            </Pressable>
        </View>
    );
}
