import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { RizzLine } from '@/data/rizzLines';

interface FavoritesStore {
    favorites: RizzLine[];
    addFavorite: (line: RizzLine) => void;
    removeFavorite: (lineId: string) => void;
    isFavorite: (lineId: string) => boolean;
    loadFavorites: () => Promise<void>;
    saveFavorites: () => Promise<void>;
}

const FAVORITES_KEY = 'favorites';

export const useFavoritesStore = create<FavoritesStore>((set, get) => ({
    favorites: [],

    addFavorite: (line) => {
        if (!get().isFavorite(line.id)) {
            set({ favorites: [line, ...get().favorites] });
            get().saveFavorites();
        }
    },

    removeFavorite: (lineId) => {
        set({ favorites: get().favorites.filter((f) => f.id !== lineId) });
        get().saveFavorites();
    },

    isFavorite: (lineId) => {
        return get().favorites.some((f) => f.id === lineId);
    },

    loadFavorites: async () => {
        try {
            const data = await AsyncStorage.getItem(FAVORITES_KEY);
            if (data) {
                set({ favorites: JSON.parse(data) });
            }
        } catch (e) {
            console.error('Failed to load favorites', e);
        }
    },

    saveFavorites: async () => {
        try {
            await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(get().favorites));
        } catch (e) {
            console.error('Failed to save favorites', e);
        }
    },
}));
