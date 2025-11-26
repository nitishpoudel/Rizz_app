import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface ThemeContextType {
    isNeonMode: boolean;
    toggleNeonMode: () => void;
}

const ThemeContext = createContext<ThemeContextType>({
    isNeonMode: true,
    toggleNeonMode: () => { },
});

export const useTheme = () => useContext(ThemeContext);

const THEME_KEY = 'neon_mode';

export function ThemeProvider({ children }: { children: React.ReactNode }) {
    const [isNeonMode, setIsNeonMode] = useState(true);

    useEffect(() => {
        loadTheme();
    }, []);

    const loadTheme = async () => {
        try {
            const value = await AsyncStorage.getItem(THEME_KEY);
            if (value !== null) {
                setIsNeonMode(value === 'true');
            }
        } catch (e) {
            console.error('Failed to load theme', e);
        }
    };

    const toggleNeonMode = async () => {
        try {
            const newValue = !isNeonMode;
            setIsNeonMode(newValue);
            await AsyncStorage.setItem(THEME_KEY, String(newValue));
        } catch (e) {
            console.error('Failed to save theme', e);
        }
    };

    return (
        <ThemeContext.Provider value={{ isNeonMode, toggleNeonMode }}>
            {children}
        </ThemeContext.Provider>
    );
}
