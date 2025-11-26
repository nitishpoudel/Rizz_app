import React from 'react';
import { StyleSheet, Text, View, Switch } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GradientBackground } from '@/components/GradientBackground';

export default function SettingsScreen() {
    return (
        <GradientBackground style={styles.container}>
            <SafeAreaView style={styles.safeArea}>
                <View style={styles.header}>
                    <Text style={styles.title}>Settings ⚙️</Text>
                </View>

                <View style={styles.section}>
                    <View style={styles.row}>
                        <Text style={styles.label}>Neon Mode</Text>
                        <Switch
                            value={true}
                            trackColor={{ false: '#767577', true: '#FF1493' }}
                            thumbColor={'#fff'}
                            disabled
                        />
                    </View>
                    <Text style={styles.description}>Neon mode is always on for maximum Rizz.</Text>
                </View>

                <View style={styles.section}>
                    <Text style={styles.version}>Rizz Master v2.0</Text>
                    <Text style={styles.creator}>Made by Nitish</Text>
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
    },
    header: {
        paddingHorizontal: 20,
        marginTop: 20,
        marginBottom: 40,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#fff',
    },
    section: {
        paddingHorizontal: 20,
        marginBottom: 30,
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        backgroundColor: 'rgba(255, 255, 255, 0.1)',
        padding: 20,
        borderRadius: 16,
        marginBottom: 10,
    },
    label: {
        fontSize: 18,
        color: '#fff',
        fontWeight: '600',
    },
    description: {
        color: 'rgba(255, 255, 255, 0.5)',
        fontSize: 14,
        marginLeft: 10,
    },
    version: {
        textAlign: 'center',
        color: 'rgba(255, 255, 255, 0.3)',
        marginTop: 50,
    },
    creator: {
        textAlign: 'center',
        color: 'rgba(255, 255, 255, 0.4)',
        marginTop: 10,
        fontSize: 14,
    },
});
