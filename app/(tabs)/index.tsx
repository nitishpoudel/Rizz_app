import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import * as Clipboard from 'expo-clipboard';
import { Ionicons } from '@expo/vector-icons';

import { GradientBackground } from '@/components/GradientBackground';
import { RizzCard } from '@/components/RizzCard';
import { GenerateButton } from '@/components/GenerateButton';
import { VoiceButton } from '@/components/VoiceButton';
import { RatingStars } from '@/components/RatingStars';
import { XPBar } from '@/components/XPBar';
import { initialRizzLines, RizzLine } from '@/data/rizzLines';
import { saveToHistory } from '@/utils/storage';
import { useUserStore } from '@/stores/userStore';
import { useFavoritesStore } from '@/stores/favoritesStore';

export default function HomeScreen() {
  const [currentLine, setCurrentLine] = useState<RizzLine | null>(null);
  const [showRating, setShowRating] = useState(false);
  const [allLines, setAllLines] = useState<RizzLine[]>(initialRizzLines);

  const addLineGenerated = useUserStore((state) => state.addLineGenerated);
  const addRating = useUserStore((state) => state.addRating);
  const loadProfile = useUserStore((state) => state.loadProfile);

  const { addFavorite, removeFavorite, isFavorite, loadFavorites } = useFavoritesStore();

  useEffect(() => {
    loadProfile();
    loadFavorites();
  }, []);

  const generateRizz = () => {
    const randomIndex = Math.floor(Math.random() * allLines.length);
    const newLine = allLines[randomIndex];
    setCurrentLine(newLine);
    setShowRating(true);
    saveToHistory(newLine);
    addLineGenerated(); // Award XP
  };

  const handleRate = (rating: number) => {
    addRating(rating);
    setShowRating(false);
  };

  const toggleFavorite = () => {
    if (currentLine) {
      if (isFavorite(currentLine.id)) {
        removeFavorite(currentLine.id);
      } else {
        addFavorite(currentLine);
      }
    }
  };

  const copyToClipboard = async () => {
    if (currentLine) {
      await Clipboard.setStringAsync(currentLine.text);
    }
  };

  const shareRizz = async () => {
    if (currentLine) {
      try {
        await Share.share({
          message: `${currentLine.text} \n\n⚡️ Sent via Rizz Master App`,
        });
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <GradientBackground style={styles.container}>
      <StatusBar style="light" />
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={styles.title}>RIZZ MASTER 🔥</Text>
        </View>

        <XPBar />

        <View style={styles.content}>
          <RizzCard line={currentLine} />

          {showRating && currentLine && (
            <View style={styles.ratingContainer}>
              <Text style={styles.ratingText}>Rate this line:</Text>
              <RatingStars onRate={handleRate} />
            </View>
          )}

          <View style={styles.actions}>
            {currentLine && (
              <>
                <VoiceButton text={currentLine.text} />
                <TouchableOpacity style={styles.iconButton} onPress={toggleFavorite}>
                  <Ionicons
                    name={isFavorite(currentLine.id) ? "heart" : "heart-outline"}
                    size={24}
                    color={isFavorite(currentLine.id) ? "#FF1493" : "#fff"}
                  />
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconButton} onPress={copyToClipboard}>
                  <Ionicons name="copy-outline" size={24} color="#fff" />
                </TouchableOpacity>
                <TouchableOpacity style={styles.iconButton} onPress={shareRizz}>
                  <Ionicons name="share-social-outline" size={24} color="#fff" />
                </TouchableOpacity>
              </>
            )}
          </View>

          <GenerateButton onPress={generateRizz} />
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
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: '900',
    color: '#fff',
    textShadowColor: '#FF1493',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
    letterSpacing: 2,
    fontStyle: 'italic',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingBottom: 80,
  },
  ratingContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  ratingText: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 8,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 30,
    height: 50,
  },
  iconButton: {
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
