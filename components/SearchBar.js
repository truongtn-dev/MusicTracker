import React from 'react';
import { TextInput, StyleSheet, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

const SearchBar = ({ value, onChangeText }) => {
    return (
        <View style={styles.container}>
            <MaterialIcons name="search" size={20} color="gray" style={styles.icon} />
            <TextInput
                style={styles.input}
                placeholder="Search albums..."
                value={value}
                onChangeText={onChangeText}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#E0F7FA', // Light blue/cyan tint
        borderRadius: 5,
        marginBottom: 10,
        paddingHorizontal: 10,
    },
    icon: { marginRight: 10 },
    input: {
        flex: 1,
        height: 45,
        fontSize: 16,
    },
});

export default SearchBar;
