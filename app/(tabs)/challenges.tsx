import React, { useEffect } from 'react';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GradientBackground } from '@/components/GradientBackground';
import { useChallengeStore } from '@/stores/challengeStore';
import { useUserStore } from '@/stores/userStore';

export default function ChallengesScreen() {
    const { dailyChallenge, completeChallenge: completeChallengeStore, loadChallengeData } = useChallengeStore();
    const completeChallenge = useUserStore((state) => state.completeChallenge);

    useEffect(() => {
        loadChallengeData();
    }, []);

    const handleComplete = () => {
        completeChallengeStore();
        completeChallenge();
    };

    return (
        <GradientBackground style={styles.container}>
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <Text style={styles.title}>Daily Challenge 🏆</Text>
                </View>

                {dailyChallenge && (
                    <View style={styles.challengeCard}>
                        <View style={styles.cardHeader}>
                            <Text style={styles.challengeTitle}>{dailyChallenge.title}</Text>
                            <Text style={styles.xpBadge}>+{dailyChallenge.xpReward} XP</Text>
                        </View>

                        <Text style={styles.description}>{dailyChallenge.description}</Text>

                        {dailyChallenge.completed ? (
                            <View style={styles.completedBanner}>
                                <Text style={styles.completedText}>✅ Completed!</Text>
                            </View>
                        ) : (
                            <TouchableOpacity style={styles.completeButton} onPress={handleComplete}>
                                <Text style={styles.completeButtonText}>Mark as Complete</Text>
                            </TouchableOpacity>
                        )}
                    </View>
                )}

                <View style={styles.infoBox}>
                    <Text style={styles.infoTitle}>💡 How It Works</Text>
                    <Text style={styles.infoText}>Complete the daily challenge to earn bonus XP and unlock special badges!</Text>
                    <Text style={styles.infoText}>🔄 New challenge every day at midnight</Text>
                </View>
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
        padding: 20,
    },
    header: {
        marginTop: 20,
        marginBottom: 30,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#fff',
    },
    challengeCard: {
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 24,
        padding: 24,
        borderWidth: 2,
        borderColor: '#FFD700',
        marginBottom: 30,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    challengeTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#fff',
        flex: 1,
    },
    xpBadge: {
        backgroundColor: '#FFD700',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        fontSize: 14,
        fontWeight: 'bold',
        color: '#000',
    },
    description: {
        fontSize: 16,
        color: 'rgba(255, 255, 255, 0.9)',
        marginBottom: 20,
        lineHeight: 24,
    },
    completeButton: {
        backgroundColor: '#00BFFF',
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
    },
    completeButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    completedBanner: {
        backgroundColor: 'rgba(0, 255, 0, 0.2)',
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: 'rgba(0, 255, 0, 0.5)',
    },
    completedText: {
        color: '#00FF00',
        fontSize: 18,
        fontWeight: 'bold',
    },
    infoBox: {
        backgroundColor: 'rgba(255, 255, 255, 0.05)',
        padding: 20,
        borderRadius: 16,
    },
    infoTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#fff',
        marginBottom: 12,
    },
    infoText: {
        fontSize: 14,
        color: 'rgba(255, 255, 255, 0.7)',
        marginBottom: 8,
        lineHeight: 20,
    },
});
