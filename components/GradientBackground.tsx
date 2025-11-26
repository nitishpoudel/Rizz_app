import React from 'react';
import { StyleSheet, ViewStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

interface GradientBackgroundProps {
    children: React.ReactNode;
    style?: ViewStyle;
}

export function GradientBackground({ children, style }: GradientBackgroundProps) {
    return (
        <LinearGradient
            // Neon gradients (#A020F0, #FF1493, #00BFFF)
            colors={['#0f0c29', '#302b63', '#24243e']} // Darker base for neon to pop
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.container, style]}
        >
            <LinearGradient
                colors={['rgba(160, 32, 240, 0.15)', 'rgba(255, 20, 147, 0.15)', 'rgba(0, 191, 255, 0.15)']}
                style={StyleSheet.absoluteFill}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            />
            {children}
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
});
