import React, { useEffect } from 'react';
import { StyleSheet, Text, View, Dimensions } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withSequence,
    withTiming
} from 'react-native-reanimated';
import { BlurView } from 'expo-blur'; // Note: expo-blur might need install if not present, but using View fallback for now if complex
import { RizzLine } from '@/data/rizzLines';

// Fallback for BlurView if not available or for simple glass effect using opacity
const GlassView = ({ style, children }: any) => (
    <View style={[style, { backgroundColor: 'rgba(255, 255, 255, 0.1)', borderColor: 'rgba(255, 255, 255, 0.2)', borderWidth: 1 }]}>
        {children}
    </View>
);

interface RizzCardProps {
    line: RizzLine | null;
}

export function RizzCard({ line }: RizzCardProps) {
    const scale = useSharedValue(0.9);
    const opacity = useSharedValue(0);

    useEffect(() => {
        if (line) {
            scale.value = withSequence(
                withTiming(0.95, { duration: 100 }),
                withSpring(1, { damping: 12 })
            );
            opacity.value = withTiming(1, { duration: 500 });
        }
    }, [line]);

    const animatedStyle = useAnimatedStyle(() => {
        return {
            transform: [{ scale: scale.value }],
            opacity: opacity.value,
        };
    });

    if (!line) {
        return (
            <GlassView style={styles.card}>
                <Text style={styles.placeholderText}>Tap the button to unleash the Rizz ⚡️</Text>
            </GlassView>
        );
    }

    return (
        <Animated.View style={[styles.container, animatedStyle]}>
            <GlassView style={styles.card}>
                <View style={styles.categoryContainer}>
                    <Text style={styles.category}>{line.category.toUpperCase()}</Text>
                </View>
                <Text style={styles.text}>"{line.text}"</Text>
            </GlassView>
        </Animated.View>
    );
}

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
    container: {
        width: '100%',
        alignItems: 'center',
        marginVertical: 20,
    },
    card: {
        width: width * 0.85,
        minHeight: 200,
        borderRadius: 24,
        padding: 30,
        alignItems: 'center',
        justifyContent: 'center',
        shadowColor: '#00BFFF', // Neon Blue shadow
        shadowOffset: {
            width: 0,
            height: 0,
        },
        shadowOpacity: 0.4,
        shadowRadius: 20,
        elevation: 10,
    },
    categoryContainer: {
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 20,
        marginBottom: 20,
    },
    category: {
        fontSize: 12,
        fontWeight: 'bold',
        color: '#FF1493', // Neon Pink
        letterSpacing: 1.5,
    },
    text: {
        fontSize: 24,
        fontWeight: '700',
        textAlign: 'center',
        color: '#fff',
        lineHeight: 34,
        textShadowColor: 'rgba(0, 0, 0, 0.5)',
        textShadowOffset: { width: 1, height: 1 },
        textShadowRadius: 2,
    },
    placeholderText: {
        fontSize: 18,
        color: 'rgba(255, 255, 255, 0.6)',
        textAlign: 'center',
        fontStyle: 'italic',
    },
});
