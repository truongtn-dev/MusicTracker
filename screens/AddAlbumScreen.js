import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { addAlbum } from '../data/albums';
import InputField from '../components/InputField';

const AddAlbumScreen = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const { refreshAlbums } = route.params || {};

    const [album, setAlbum] = useState({
        id: Date.now().toString(),
        name: '',
        artist: '',
        releaseDate: '',
        genre: '',
        trackCount: '',
        price: '',
        rating: '',
        favorite: false,
    });

    const handleSave = async () => {
        if (!album.name || !album.artist) {
            Alert.alert('Error', 'Please fill in all fields', [{ text: 'OK' }]);
            return;
        }

        // Simple validation with casting
        if (isNaN(Number(album.trackCount)) || isNaN(Number(album.price)) || isNaN(Number(album.rating))) {
            Alert.alert('Error', 'Track Count, Price, and Rating must be numeric', [{ text: 'OK' }]);
            return;
        }

        await addAlbum(album);
        Alert.alert('Success', 'Album added successfully', [
            {
                text: 'OK',
                onPress: () => {
                    // Reset form for next use
                    setAlbum({
                        id: Date.now().toString(),
                        name: '',
                        artist: '',
                        releaseDate: '',
                        genre: '',
                        trackCount: '',
                        price: '',
                        rating: '',
                        favorite: false,
                    });
                    if (refreshAlbums) refreshAlbums();
                    navigation.navigate('Home');
                },
            },
        ]);
    };

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <MaterialIcons name="arrow-back" size={24} color="black" />
                </TouchableOpacity>
            </View>
            <Text style={styles.screenTitle}>Add Album</Text>

            <ScrollView style={styles.content}>
                <InputField
                    label="Name"
                    value={album.name}
                    onChangeText={(text) => setAlbum({ ...album, name: text })}
                />
                <InputField
                    label="Artist"
                    value={album.artist}
                    onChangeText={(text) => setAlbum({ ...album, artist: text })}
                />
                <InputField
                    label="Release Date (YYYY-MM-DD)"
                    value={album.releaseDate}
                    onChangeText={(text) => setAlbum({ ...album, releaseDate: text })}
                />
                <InputField
                    label="Genre"
                    value={album.genre}
                    onChangeText={(text) => setAlbum({ ...album, genre: text })}
                />
                <InputField
                    label="Track Count"
                    value={album.trackCount}
                    onChangeText={(text) => setAlbum({ ...album, trackCount: text })}
                    keyboardType="numeric"
                />
                <InputField
                    label="Price"
                    value={album.price}
                    onChangeText={(text) => setAlbum({ ...album, price: text })}
                    keyboardType="numeric"
                />
                <InputField
                    label="Rating"
                    value={album.rating}
                    onChangeText={(text) => setAlbum({ ...album, rating: text })}
                    keyboardType="numeric"
                />
            </ScrollView>

            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
                <Text style={styles.saveButtonText}>SAVE</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    header: { padding: 15, paddingBottom: 5 },
    screenTitle: { fontSize: 22, fontWeight: 'bold', marginLeft: 20, marginBottom: 15, color: '#333' },
    content: { flex: 1, paddingHorizontal: 20 },
    saveButton: {
        backgroundColor: '#2196F3', // Blue
        padding: 15,
        alignItems: 'center',
        justifyContent: 'center',
    },
    saveButtonText: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
        textTransform: 'uppercase',
    },
});

export default AddAlbumScreen;
