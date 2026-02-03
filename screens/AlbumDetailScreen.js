import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useNavigation, useRoute } from '@react-navigation/native';

const DetailRow = ({ value }) => (
    <View style={styles.row}>
        <Text style={styles.value}>{value}</Text>
    </View>
);

const AlbumDetailScreen = () => {
    const navigation = useNavigation();
    const route = useRoute();
    const { album } = route.params;

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <MaterialIcons name="arrow-back" size={24} color="black" />
                </TouchableOpacity>
            </View>
            <Text style={styles.screenTitle}>Album Detail</Text>

            <View style={styles.content}>
                <DetailRow value={album.name} />
                <DetailRow value={album.artist} />
                <DetailRow value={album.releaseDate} />
                <DetailRow value={album.genre} />
                <DetailRow value={album.trackCount} />
                <DetailRow value={Number(album.price).toFixed(2)} />
                <View style={styles.row}>
                    <Text style={styles.value}>{album.rating}</Text>
                </View>
            </View>

            <TouchableOpacity
                style={styles.saveButton}
                onPress={() =>
                    navigation.navigate('UpdateAlbum', {
                        album,
                        refreshAlbums: route.params?.refreshAlbums,
                    })
                }
            >
                <Text style={styles.saveButtonText}>EDIT</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    header: { padding: 15, paddingBottom: 5 },
    screenTitle: { fontSize: 22, fontWeight: 'bold', marginLeft: 20, marginBottom: 15, color: '#333' },
    content: { flex: 1, paddingHorizontal: 20 },
    row: {
        paddingVertical: 15,
        borderBottomWidth: 1,
        borderBottomColor: '#eee',
    },
    value: {
        fontSize: 16,
        color: '#333',
    },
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

export default AlbumDetailScreen;
