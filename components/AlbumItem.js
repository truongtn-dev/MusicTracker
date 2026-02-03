import React from 'react';
import { View, Text, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { toggleFavorite, deleteAlbum } from '../data/albums';

const AlbumItem = ({ album, refreshAlbums }) => {
    const navigation = useNavigation();

    const handleDelete = () => {
        Alert.alert(
            'Delete Album',
            'Are you sure you want to delete this Album?',
            [
                { text: 'CANCEL', style: 'cancel' },
                {
                    text: 'OK',
                    onPress: async () => {
                        await deleteAlbum(album.id);
                        if (refreshAlbums) refreshAlbums();
                        Alert.alert('Success', 'Album deleted successfully!', [{ text: 'OK' }]);
                    },
                },
            ]
        );
    };

    const handleToggleFavorite = async () => {
        await toggleFavorite(album.id);
        if (refreshAlbums) refreshAlbums();
    };

    return (
        <View style={styles.card}>
            <TouchableOpacity
                onPress={() => navigation.navigate('AlbumDetail', { album, refreshAlbums })}
            >
                <Text style={styles.albumTitle}>{album.name}</Text>
                <Text style={styles.albumArtist}>{album.artist}</Text>
                <Text style={styles.albumInfo}>{album.genre}</Text>
                <Text style={styles.albumInfo}>{Number(album.price).toFixed(2)}</Text>
                <View style={styles.ratingContainer}>
                    <Text style={styles.albumInfo}>{album.rating}</Text>
                    <MaterialIcons name="star" size={16} color="#FFD700" style={{ marginLeft: 2 }} />
                </View>
            </TouchableOpacity>

            <View style={styles.actionsContainer}>
                <TouchableOpacity onPress={handleToggleFavorite}>
                    <MaterialIcons
                        name={album.favorite ? 'favorite' : 'favorite-border'}
                        size={24}
                        color="red"
                    />
                </TouchableOpacity>

                <View style={styles.rightActions}>
                    <TouchableOpacity onPress={() => navigation.navigate('UpdateAlbum', { album, refreshAlbums })} style={styles.actionButton}>
                        <MaterialIcons name="edit" size={24} color="blue" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={handleDelete} style={styles.actionButton}>
                        <MaterialIcons name="delete" size={24} color="red" />
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    );
};

const styles = StyleSheet.create({
    card: {
        backgroundColor: 'white',
        padding: 15,
        marginVertical: 5,
        marginHorizontal: 2,
        borderRadius: 8,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 1,
    },
    albumTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 2 },
    albumArtist: { fontSize: 14, color: '#555', marginBottom: 4 },
    albumInfo: { fontSize: 14, color: '#333' },
    ratingContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
    actionsContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 10
    },
    rightActions: { flexDirection: 'row' },
    actionButton: { marginLeft: 15 },
});

export default AlbumItem;
