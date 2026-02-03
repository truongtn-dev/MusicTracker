import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getAlbums } from '../data/albums';
import AlbumItem from '../components/AlbumItem';

const FavoritesScreen = () => {
    const [favorites, setFavorites] = useState([]);

    const loadFavorites = async () => {
        const albums = await getAlbums();
        setFavorites(albums.filter((album) => album.favorite));
    };

    useFocusEffect(
        useCallback(() => {
            loadFavorites();
        }, [])
    );

    return (
        <View style={styles.container}>
            <Text style={styles.screenTitle}>Favorites</Text>
            <FlatList
                data={favorites}
                renderItem={({ item }) => (
                    <AlbumItem album={item} refreshAlbums={loadFavorites} />
                )}
                keyExtractor={(item) => item.id}
                ListEmptyComponent={<Text>Không có album yêu thích nào!</Text>}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 10, backgroundColor: '#fff' },
    screenTitle: { fontSize: 24, fontWeight: 'bold', marginBottom: 15, color: '#333' },
});

export default FavoritesScreen;
