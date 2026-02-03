import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import { MaterialIcons } from '@expo/vector-icons';
import { updateAlbum } from '../data/albums';
import InputField from '../components/InputField';

const UpdateAlbumScreen = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const { album, refreshAlbums } = route.params;

    const [updatedAlbum, setUpdatedAlbum] = useState({ ...album });

    const handleSave = async () => {
        if (!updatedAlbum.name || !updatedAlbum.artist) {
            Alert.alert('Error', 'Please fill in all fields', [{ text: 'OK' }]);
            return;
        }

        if (isNaN(Number(updatedAlbum.trackCount)) || isNaN(Number(updatedAlbum.price)) || isNaN(Number(updatedAlbum.rating))) {
            Alert.alert('Error', 'Track Count, Price, and Rating must be numeric', [{ text: 'OK' }]);
            return;
        }

        await updateAlbum(updatedAlbum);
        Alert.alert('Success', 'Album updated successfully', [
            {
                text: 'OK',
                onPress: () => {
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
            <Text style={styles.screenTitle}>Update Album</Text>

            <ScrollView style={styles.content}>
                <InputField
                    label="Name"
                    value={updatedAlbum.name}
                    onChangeText={(text) => setUpdatedAlbum({ ...updatedAlbum, name: text })}
                />
                <InputField
                    label="Artist"
                    value={updatedAlbum.artist}
                    onChangeText={(text) => setUpdatedAlbum({ ...updatedAlbum, artist: text })}
                />
                <InputField
                    label="Release Date (YYYY-MM-DD)"
                    value={updatedAlbum.releaseDate}
                    onChangeText={(text) => setUpdatedAlbum({ ...updatedAlbum, releaseDate: text })}
                />
                <InputField
                    label="Genre"
                    value={updatedAlbum.genre}
                    onChangeText={(text) => setUpdatedAlbum({ ...updatedAlbum, genre: text })}
                />
                <InputField
                    label="Track Count"
                    value={updatedAlbum.trackCount ? updatedAlbum.trackCount.toString() : ''}
                    onChangeText={(text) => setUpdatedAlbum({ ...updatedAlbum, trackCount: text })}
                    keyboardType="numeric"
                />
                <InputField
                    label="Price"
                    value={updatedAlbum.price ? updatedAlbum.price.toString() : ''}
                    onChangeText={(text) => setUpdatedAlbum({ ...updatedAlbum, price: text })}
                    keyboardType="numeric"
                />
                <InputField
                    label="Rating"
                    value={updatedAlbum.rating ? updatedAlbum.rating.toString() : ''}
                    onChangeText={(text) => setUpdatedAlbum({ ...updatedAlbum, rating: text })}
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
        backgroundColor: '#2196F3',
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

export default UpdateAlbumScreen;
