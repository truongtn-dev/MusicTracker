import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, Image, FlatList, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getAlbums } from '../data/albums';
import AlbumItem from '../components/AlbumItem';
import SearchBar from '../components/SearchBar';

const HomeScreen = ({ navigation }) => {
    const [albums, setAlbums] = useState([]);
    const [searchQuery, setSearchQuery] = useState('');

    const loadAlbums = async () => {
        const storedAlbums = await getAlbums();
        setAlbums(storedAlbums);
    };

    useFocusEffect(
        useCallback(() => {
            loadAlbums();
        }, [])
    );

    useEffect(() => {
        navigation.setParams({ refreshAlbums: loadAlbums });
    }, [navigation]);

    const filteredAlbums = albums.filter((album) =>
        album.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <View style={styles.container}>
            <Text style={styles.screenTitle}>Home</Text>
            <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
            <Image source={require('../assets/banner.jpg')} style={styles.banner} />
            <FlatList
                data={filteredAlbums}
                renderItem={({ item }) => (
                    <AlbumItem album={item} refreshAlbums={loadAlbums} />
                )}
                keyExtractor={(item) => item.id}
                ListEmptyComponent={<Text>Không có album nào!</Text>}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, padding: 10, backgroundColor: '#fff' },
    screenTitle: { fontSize: 24, fontWeight: 'bold', marginBottom: 15, color: '#333' },
    banner: { width: '100%', height: 150, resizeMode: 'cover', marginBottom: 10, borderRadius: 10 },
});

export default HomeScreen;
