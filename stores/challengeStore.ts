import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Challenge {
    id: string;
    title: string;
    description: string;
    xpReward: number;
    date: string; // YYYY-MM-DD format
    completed: boolean;
}

interface ChallengeStore {
    dailyChallenge: Challenge | null;
    generateDailyChallenge: () => void;
    completeChallenge: () => void;
    loadChallengeData: () => Promise<void>;
    saveChallengeData: () => Promise<void>;
}

const CHALLENGE_KEY = 'daily_challenge';

const challengeTemplates = [
    { title: 'Smooth Operator', description: 'Generate 5 smooth category lines', xpReward: 150 },
    { title: 'Cheesy Master', description: 'Generate 5 cheesy category lines', xpReward: 150 },
    { title: 'Funny Business', description: 'Rate 10 lines', xpReward: 200 },
    { title: 'Favorite Five', description: 'Add 5 lines to favorites', xpReward: 100 },
    { title: 'Rizz Marathon', description: 'Generate 20 lines in one day', xpReward: 300 },
    { title: 'Voice Master', description: 'Use voice feature 10 times', xpReward: 150 },
    { title: '5-Star Specialist', description: 'Give 5-star ratings 5 times', xpReward: 200 },
];

const getTodayDate = () => {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
};

export const useChallengeStore = create<ChallengeStore>((set, get) => ({
    dailyChallenge: null,

    generateDailyChallenge: () => {
        const today = getTodayDate();
        const existing = get().dailyChallenge;

        // Only generate if no challenge exists or if it's a new day
        if (!existing || existing.date !== today) {
            const template = challengeTemplates[Math.floor(Math.random() * challengeTemplates.length)];
            const challenge: Challenge = {
                id: `challenge-${today}`,
                ...template,
                date: today,
                completed: false,
            };
            set({ dailyChallenge: challenge });
            get().saveChallengeData();
        }
    },

    completeChallenge: () => {
        const challenge = get().dailyChallenge;
        if (challenge && !challenge.completed) {
            set({
                dailyChallenge: {
                    ...challenge,
                    completed: true,
                },
            });
            get().saveChallengeData();
        }
    },

    loadChallengeData: async () => {
        try {
            const data = await AsyncStorage.getItem(CHALLENGE_KEY);
            if (data) {
                const challenge: Challenge = JSON.parse(data);
                const today = getTodayDate();

                // If challenge is from today, load it; otherwise generate new one
                if (challenge.date === today) {
                    set({ dailyChallenge: challenge });
                } else {
                    get().generateDailyChallenge();
                }
            } else {
                get().generateDailyChallenge();
            }
        } catch (e) {
            console.error('Failed to load challenge', e);
            get().generateDailyChallenge();
        }
    },

    saveChallengeData: async () => {
        try {
            const challenge = get().dailyChallenge;
            if (challenge) {
                await AsyncStorage.setItem(CHALLENGE_KEY, JSON.stringify(challenge));
            }
        } catch (e) {
            console.error('Failed to save challenge', e);
        }
    },
}));
