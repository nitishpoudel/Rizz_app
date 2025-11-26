import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Badge } from '@/stores/userStore';

interface BadgeCardProps {
    badge: Badge;
    size?: 'small' | 'large';
}

export function BadgeCard({ badge, size = 'large' }: BadgeCardProps) {
    const isSmall = size === 'small';

    return (
        <View style={[styles.container, isSmall && styles.containerSmall, !badge.unlocked && styles.locked]}>
            <Text style={[styles.icon, isSmall && styles.iconSmall]}>{badge.icon}</Text>
            <Text style={[styles.name, isSmall && styles.nameSmall]}>{badge.name}</Text>
            {!isSmall && (
                <Text style={styles.description}>{badge.description}</Text>
            )}
            {!badge.unlocked && <View style={styles.lockedOverlay} />}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 16,
        padding: 16,
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 120,
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.2)',
    },
    containerSmall: {
        padding: 8,
        minWidth: 80,
    },
    locked: {
        opacity: 0.4,
    },
    icon: {
        fontSize: 48,
        marginBottom: 8,
    },
    iconSmall: {
        fontSize: 32,
        marginBottom: 4,
    },
    name: {
        fontSize: 14,
        fontWeight: 'bold',
        color: '#fff',
        textAlign: 'center',
        marginBottom: 4,
    },
    nameSmall: {
        fontSize: 12,
    },
    description: {
        fontSize: 11,
        color: 'rgba(255, 255, 255, 0.7)',
        textAlign: 'center',
    },
    lockedOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        borderRadius: 16,
    },
});
