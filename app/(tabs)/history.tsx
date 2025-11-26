import React, { useCallback, useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import { useFocusEffect } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

import { GradientBackground } from '@/components/GradientBackground';
import { RizzLine } from '@/data/rizzLines';
import { getHistory, clearHistory } from '@/utils/storage';

export default function HistoryScreen() {
    const [history, setHistory] = useState<RizzLine[]>([]);

    useFocusEffect(
        useCallback(() => {
            loadHistory();
        }, [])
    );

    const loadHistory = async () => {
        const data = await getHistory();
        setHistory(data);
    };

    const handleClearHistory = async () => {
        await clearHistory();
        setHistory([]);
    };

    const renderItem = ({ item }: { item: RizzLine }) => (
        <View style={styles.itemContainer}>
            <View style={styles.itemHeader}>
                <Text style={styles.category}>{item.category.toUpperCase()}</Text>
            </View>
            <Text style={styles.text}>"{item.text}"</Text>
        </View>
    );

    return (
        <GradientBackground style={styles.container}>
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <Text style={styles.title}>History 📜</Text>
                    {history.length > 0 && (
                        <TouchableOpacity onPress={handleClearHistory} style={styles.clearButton}>
                            <Ionicons name="trash-outline" size={24} color="#FF1493" />
                        </TouchableOpacity>
                    )}
                </View>

                <FlatList
                    data={history}
                    renderItem={renderItem}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContent}
                    ListEmptyComponent={
                        <View style={styles.emptyContainer}>
                            <Text style={styles.emptyText}>No rizz yet. Go generate some!</Text>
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
    clearButton: {
        padding: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 12,
    },
    listContent: {
        padding: 20,
        paddingBottom: 100,
    },
    itemContainer: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.1)',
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
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 100,
    },
    emptyText: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 18,
    },
});
