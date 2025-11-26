import React, { useState } from 'react';
import { View, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface RatingStarsProps {
    onRate: (rating: number) => void;
    initialRating?: number;
}

export function RatingStars({ onRate, initialRating = 0 }: RatingStarsProps) {
    const [rating, setRating] = useState(initialRating);
    const [hoverRating, setHoverRating] = useState(0);

    const handleRate = (value: number) => {
        setRating(value);
        onRate(value);
    };

    const displayRating = hoverRating || rating;

    return (
        <View style={styles.container}>
            {[1, 2, 3, 4, 5].map((value) => (
                <TouchableOpacity
                    key={value}
                    onPress={() => handleRate(value)}
                    style={styles.star}
                >
                    <Ionicons
                        name={value <= displayRating ? 'star' : 'star-outline'}
                        size={32}
                        color={value <= displayRating ? '#FFD700' : 'rgba(255, 255, 255, 0.3)'}
                    />
                </TouchableOpacity>
            ))}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        gap: 8,
        justifyContent: 'center',
        marginVertical: 16,
    },
    star: {
        padding: 4,
    },
});
