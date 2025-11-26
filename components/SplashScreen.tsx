import React, { useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import Animated, {
    useSharedValue,
    useAnimatedStyle,
    withSpring,
    withSequence,
    withTiming,
    runOnJS,
} from 'react-native-reanimated';
import { LinearGradient } from 'expo-linear-gradient';

interface SplashScreenProps {
    onFinish: () => void;
}

export function SplashScreen({ onFinish }: SplashScreenProps) {
    const scale = useSharedValue(0.3);
    const opacity = useSharedValue(0);
    const titleOpacity = useSharedValue(0);

    useEffect(() => {
        // Logo animation
        scale.value = withSequence(
            withSpring(1.2, { damping: 10 }),
            withSpring(1, { damping: 15 })
        );

        opacity.value = withTiming(1, { duration: 500 });

        // Title animation
        setTimeout(() => {
            titleOpacity.value = withTiming(1, { duration: 800 });
        }, 300);

        // Finish animation after 2.5 seconds
        setTimeout(() => {
            opacity.value = withTiming(0, { duration: 500 }, () => {
                runOnJS(onFinish)();
            });
        }, 2500);
    }, []);

    const logoStyle = useAnimatedStyle(() => ({
        transform: [{ scale: scale.value }],
        opacity: opacity.value,
    }));

    const titleStyle = useAnimatedStyle(() => ({
        opacity: titleOpacity.value,
    }));

    return (
        <LinearGradient
            colors={['#0f0c29', '#302b63', '#24243e']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.container}
        >
            <LinearGradient
                colors={['rgba(160, 32, 240, 0.15)', 'rgba(255, 20, 147, 0.15)', 'rgba(0, 191, 255, 0.15)']}
                style={StyleSheet.absoluteFill}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            />

            <View style={styles.content}>
                <Animated.View style={[styles.logoContainer, logoStyle]}>
                    <Text style={styles.logo}>🔥</Text>
                </Animated.View>

                <Animated.Text style={[styles.title, titleStyle]}>
                    RIZZ MASTER
                </Animated.Text>

                <Animated.Text style={[styles.subtitle, titleStyle]}>
                    Level Up Your Game
                </Animated.Text>
            </View>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        alignItems: 'center',
    },
    logoContainer: {
        marginBottom: 20,
    },
    logo: {
        fontSize: 120,
    },
    title: {
        fontSize: 48,
        fontWeight: '900',
        color: '#fff',
        textShadowColor: '#FF1493',
        textShadowOffset: { width: 0, height: 0 },
        textShadowRadius: 20,
        letterSpacing: 4,
        fontStyle: 'italic',
        marginBottom: 10,
    },
    subtitle: {
        fontSize: 18,
        color: 'rgba(255, 255, 255, 0.8)',
        letterSpacing: 2,
    },
});
