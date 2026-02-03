import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'albums';

// Lấy tất cả album
export const getAlbums = async () => {
    try {
        const storedAlbums = await AsyncStorage.getItem(STORAGE_KEY);
        return storedAlbums ? JSON.parse(storedAlbums) : [];
    } catch (error) {
        console.error('Error getting albums:', error);
        return [];
    }
};

// Lưu album mới
export const addAlbum = async (album) => {
    try {
        const albums = await getAlbums();
        albums.push(album);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(albums));
    } catch (error) {
        console.error('Error adding album:', error);
    }
};

// Cập nhật album
export const updateAlbum = async (updatedAlbum) => {
    try {
        let albums = await getAlbums();
        albums = albums.map((album) =>
            album.id === updatedAlbum.id ? updatedAlbum : album
        );
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(albums));
    } catch (error) {
        console.error('Error updating album:', error);
    }
};

// Xóa album
export const deleteAlbum = async (id) => {
    try {
        let albums = await getAlbums();
        albums = albums.filter((album) => album.id !== id);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(albums));
    } catch (error) {
        console.error('Error deleting album:', error);
    }
};

// Đổi trạng thái yêu thích
export const toggleFavorite = async (id) => {
    try {
        let albums = await getAlbums();
        albums = albums.map((album) =>
            album.id === id ? { ...album, favorite: !album.favorite } : album
        );
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(albums));
    } catch (error) {
        console.error('Error toggling favorite:', error);
    }
};
