import React, { useState } from 'react';
import { TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Speech from 'expo-speech';

interface VoiceButtonProps {
    text: string;
    size?: number;
}

export function VoiceButton({ text, size = 28 }: VoiceButtonProps) {
    const [isSpeaking, setIsSpeaking] = useState(false);

    const handleSpeak = async () => {
        if (isSpeaking) {
            Speech.stop();
            setIsSpeaking(false);
        } else {
            setIsSpeaking(true);
            Speech.speak(text, {
                pitch: 1.2, // Higher pitch for feminine voice
                rate: 0.9, // Slightly slower for clarity
                language: 'en-US',
                onDone: () => setIsSpeaking(false),
                onStopped: () => setIsSpeaking(false),
                onError: () => setIsSpeaking(false),
            });
        }
    };

    return (
        <TouchableOpacity style={styles.button} onPress={handleSpeak}>
            {isSpeaking ? (
                <ActivityIndicator size="small" color="#fff" />
            ) : (
                <Ionicons name="volume-high-outline" size={24} color="#fff" />
            )}
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: 'rgba(255, 255, 255, 0.15)',
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: 'rgba(255, 255, 255, 0.3)',
    },
});
