import React, { useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { GradientBackground } from '@/components/GradientBackground';
import { useFavoritesStore } from '@/stores/favoritesStore';
import { RizzLine } from '@/data/rizzLines';

export default function FavoritesScreen() {
    const { favorites, removeFavorite, loadFavorites } = useFavoritesStore();

    useEffect(() => {
        loadFavorites();
    }, []);

    const renderItem = ({ item }: { item: RizzLine }) => (
        <View style={styles.itemContainer}>
            <View style={styles.itemContent}>
                <View style={styles.itemHeader}>
                    <Text style={styles.category}>{item.category.toUpperCase()}</Text>
                </View>
                <Text style={styles.text}>"{item.text}"</Text>
            </View>
            <TouchableOpacity onPress={() => removeFavorite(item.id)} style={styles.deleteButton}>
                <Ionicons name="heart" size={24} color="#FF1493" />
            </TouchableOpacity>
        </View>
    );

    return (
        <GradientBackground style={styles.container}>
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <Text style={styles.title}>Favorites ❤️</Text>
                    <Text style={styles.count}>{favorites.length} saved</Text>
                </View>

                <FlatList
                    data={favorites}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyText}>No favorites yet!</Text>
                            <Text style={styles.emptySubtext}>Tap the heart ❤️ on any line to save it</Text>
                        </View>
                    }
                />
            </SafeAreaView>
        </GradientBackground>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        marginTop: 20,
        marginBottom: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#fff',
    },
    count: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.7)',
    },
    listContent: {
        padding: 20,
        paddingBottom: 100,
    },
    itemContainer: {
        flexDirection: 'row',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
        alignItems: 'center',
    },
    itemContent: {
        flex: 1,
    },
    itemHeader: {
        marginBottom: 8,
    },
    category: {
        fontSize: 10,
        fontWeight: 'bold',
        color: '#00BFFF',
        letterSpacing: 1,
    },
    text: {
        fontSize: 16,
        color: '#fff',
        lineHeight: 24,
    },
    deleteButton: {
        padding: 8,
        marginLeft: 12,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 100,
    },
    emptyText: {
        color: '#fff',
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 8,
    },
    emptySubtext: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 14,
    },
});
