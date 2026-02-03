import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { MaterialIcons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import AddAlbumScreen from '../screens/AddAlbumScreen';
import FavoritesScreen from '../screens/FavoritesScreen';
import AlbumDetailScreen from '../screens/AlbumDetailScreen';
import UpdateAlbumScreen from '../screens/UpdateAlbumScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const HomeStack = ({ route }) => {
    const { refreshAlbums } = route.params || {};
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen
                name="HomeScreen"
                component={HomeScreen}
                initialParams={{ refreshAlbums }}
            />
            <Stack.Screen
                name="AlbumDetail"
                component={AlbumDetailScreen}
            />
            <Stack.Screen
                name="UpdateAlbum"
                component={UpdateAlbumScreen}
                initialParams={{ refreshAlbums }}
            />
        </Stack.Navigator>
    );
};

const AddStack = ({ route }) => {
    const { refreshAlbums } = route.params || {};
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen
                name="AddAlbumScreen"
                component={AddAlbumScreen}
                initialParams={{ refreshAlbums }}
            />
        </Stack.Navigator>
    );
};

const FavoritesStack = () => (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen
            name="FavoritesScreen"
            component={FavoritesScreen}
        />
        <Stack.Screen
            name="AlbumDetail"
            component={AlbumDetailScreen}
        />
        <Stack.Screen
            name="UpdateAlbum"
            component={UpdateAlbumScreen}
        />
    </Stack.Navigator>
);

const AppNavigator = () => {
    return (
        <NavigationContainer>
            <Tab.Navigator
                screenOptions={({ route }) => ({
                    tabBarIcon: ({ color, size }) => {
                        let iconName;
                        if (route.name === 'Home') iconName = 'home';
                        else if (route.name === 'Add') iconName = 'add';
                        else if (route.name === 'Favorites') iconName = 'favorite';
                        return <MaterialIcons name={iconName} color={color} size={size} />;
                    },
                    headerShown: false,
                    tabBarActiveTintColor: '#2196F3',
                    tabBarInactiveTintColor: 'gray',
                    tabBarStyle: { paddingBottom: 5, paddingTop: 5, height: 60 }
                })}
            >
                <Tab.Screen name="Home" component={HomeStack} />
                <Tab.Screen name="Add" component={AddStack} options={{ tabBarLabel: 'Add Album' }} />
                <Tab.Screen name="Favorites" component={FavoritesStack} />
            </Tab.Navigator>
        </NavigationContainer>
    );
};

export default AppNavigator;
