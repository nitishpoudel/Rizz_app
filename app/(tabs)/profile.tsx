import React, { useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GradientBackground } from '@/components/GradientBackground';
import { XPBar } from '@/components/XPBar';
import { BadgeCard } from '@/components/BadgeCard';
import { useUserStore } from '@/stores/userStore';

export default function ProfileScreen() {
    const { linesGenerated, linesRated, challengesCompleted, badges, loadProfile } = useUserStore();

    useEffect(() => {
        loadProfile();
    }, []);

    const unlockedBadges = badges.filter((b) => b.unlocked);
    const lockedBadges = badges.filter((b) => !b.unlocked);

    return (
        <GradientBackground style={styles.container}>
            <SafeAreaView style={styles.safeArea}>
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <View style={styles.header}>
                        <Text style={styles.title}>Profile 👤</Text>
                    </View>

                    <XPBar />

                    <View style={styles.statsContainer}>
                        <Text style={styles.sectionTitle}>📊 Stats</Text>
                        <View style={styles.statsGrid}>
                            <View style={styles.statCard}>
                                <Text style={styles.statValue}>{linesGenerated}</Text>
                                <Text style={styles.statLabel}>Lines Generated</Text>
                            </View>
                            <View style={styles.statCard}>
                                <Text style={styles.statValue}>{linesRated}</Text>
                                <Text style={styles.statLabel}>Lines Rated</Text>
                            </View>
                            <View style={styles.statCard}>
                                <Text style={styles.statValue}>{challengesCompleted}</Text>
                                <Text style={styles.statLabel}>Challenges Done</Text>
                            </View>
                            <View style={styles.statCard}>
                                <Text style={styles.statValue}>{unlockedBadges.length}/{badges.length}</Text>
                                <Text style={styles.statLabel}>Badges</Text>
                            </View>
                        </View>
                    </View>

                    <View style={styles.badgesContainer}>
                        <Text style={styles.sectionTitle}>🏆 Badges</Text>

                        {unlockedBadges.length > 0 && (
                            <>
                                <Text style={styles.subsectionTitle}>Unlocked</Text>
                                <View style={styles.badgesGrid}>
                                    {unlockedBadges.map((badge) => (
                                        <BadgeCard key={badge.id} badge={badge} size="small" />
                                    ))}
                                </View>
                            </>
                        )}

                        {lockedBadges.length > 0 && (
                            <>
                                <Text style={styles.subsectionTitle}>Locked</Text>
                                <View style={styles.badgesGrid}>
                                    {lockedBadges.map((badge) => (
                                        <BadgeCard key={badge.id} badge={badge} size="small" />
                                    ))}
                                </View>
                            </>
                        )}
                    </View>
                </ScrollView>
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
    scrollContent: {
        paddingBottom: 100,
    },
    header: {
        paddingHorizontal: 20,
        marginTop: 20,
        marginBottom: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#fff',
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 16,
    },
    subsectionTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: 'rgba(255, 255, 255, 0.8)',
        marginTop: 20,
        marginBottom: 12,
    },
    statsContainer: {
        paddingHorizontal: 20,
        marginBottom: 30,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
    statCard: {
        flex: 1,
        minWidth: '45%',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
    },
    statValue: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#FFD700',
        marginBottom: 4,
    },
    statLabel: {
        fontSize: 12,
        color: 'rgba(255, 255, 255, 0.7)',
        textAlign: 'center',
    },
    badgesContainer: {
        paddingHorizontal: 20,
    },
    badgesGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 12,
    },
});
