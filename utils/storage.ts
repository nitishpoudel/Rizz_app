import AsyncStorage from '@react-native-async-storage/async-storage';
import { RizzLine } from '@/data/rizzLines';

const HISTORY_KEY = 'rizz_history';

export const saveToHistory = async (line: RizzLine) => {
    try {
        const existingHistory = await getHistory();
        // Avoid duplicates
        if (existingHistory.some((item) => item.id === line.id)) return;

        const newHistory = [line, ...existingHistory];
        await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
    } catch (e) {
        console.error('Failed to save history', e);
    }
};

export const getHistory = async (): Promise<RizzLine[]> => {
    try {
        const jsonValue = await AsyncStorage.getItem(HISTORY_KEY);
        return jsonValue != null ? JSON.parse(jsonValue) : [];
    } catch (e) {
        console.error('Failed to fetch history', e);
        return [];
    }
};

export const clearHistory = async () => {
    try {
        await AsyncStorage.removeItem(HISTORY_KEY);
    } catch (e) {
        console.error('Failed to clear history', e);
    }
};
