import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useUserStore, getLevelInfo } from '@/stores/userStore';

export function XPBar() {
    const xp = useUserStore((state) => state.xp);
    const levelInfo = getLevelInfo(xp);

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.level}>Level {levelInfo.level}</Text>
                <Text style={styles.title}>{levelInfo.title}</Text>
                <Text style={styles.xp}>{levelInfo.currentXP} / {levelInfo.nextLevelXP} XP</Text>
            </View>
            <View style={styles.barContainer}>
                <View style={[styles.barFill, { width: `${levelInfo.progress * 100}%` }]} />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        paddingVertical: 16,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 16,
        marginHorizontal: 20,
        marginBottom: 20,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 12,
    },
    level: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#FFD700',
    },
    title: {
        fontSize: 14,
        color: '#fff',
        fontWeight: '600',
    },
    xp: {
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.7)',
    },
    barContainer: {
        height: 8,
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 4,
        overflow: 'hidden',
    },
    barFill: {
        height: '100%',
        backgroundColor: '#FFD700',
        borderRadius: 4,
    },
});
