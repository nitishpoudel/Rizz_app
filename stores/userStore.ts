import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface Badge {
    id: string;
    name: string;
    description: string;
    icon: string;
    unlocked: boolean;
    unlockedAt?: Date;
}

export interface UserProfile {
    xp: number;
    level: number;
    linesGenerated: number;
    linesRated: number;
    totalRating: number;
    badges: Badge[];
    challengesCompleted: number;
    joinedDate: Date;
}

interface UserStore extends UserProfile {
    addXP: (amount: number) => void;
    addLineGenerated: () => void;
    addRating: (rating: number) => void;
    unlockBadge: (badgeId: string) => void;
    completeChallenge: () => void;
    loadProfile: () => Promise<void>;
    saveProfile: () => Promise<void>;
}

const LEVEL_THRESHOLDS = [
    { level: 1, xp: 0, title: 'Rizz Rookie' },
    { level: 2, xp: 100, title: 'Smooth Talker' },
    { level: 3, xp: 250, title: 'Charmer' },
    { level: 4, xp: 500, title: 'Rizz Master' },
    { level: 5, xp: 1000, title: 'Rizz Legend' },
    { level: 6, xp: 2000, title: 'Rizz God' },
];

export const getLevelInfo = (xp: number) => {
    for (let i = LEVEL_THRESHOLDS.length - 1; i >= 0; i--) {
        if (xp >= LEVEL_THRESHOLDS[i].xp) {
            const nextLevel = LEVEL_THRESHOLDS[i + 1];
            return {
                level: LEVEL_THRESHOLDS[i].level,
                title: LEVEL_THRESHOLDS[i].title,
                currentXP: xp,
                nextLevelXP: nextLevel ? nextLevel.xp : xp,
                progress: nextLevel ? (xp - LEVEL_THRESHOLDS[i].xp) / (nextLevel.xp - LEVEL_THRESHOLDS[i].xp) : 1,
            };
        }
    }
    return {
        level: 1,
        title: 'Rizz Rookie',
        currentXP: xp,
        nextLevelXP: 100,
        progress: xp / 100,
    };
};

const STORAGE_KEY = 'user_profile';

const initialBadges: Badge[] = [
    { id: 'first_rizz', name: 'First Rizz', description: 'Generated your first line', icon: '🎯', unlocked: false },
    { id: 'smooth_10', name: 'Smooth Operator', description: 'Generated 10 lines', icon: '😎', unlocked: false },
    { id: 'master_50', name: 'Rizz Master', description: 'Generated 50 lines', icon: '👑', unlocked: false },
    { id: 'legend_100', name: 'Rizz Legend', description: 'Generated 100 lines', icon: '⚡️', unlocked: false },
    { id: 'god_500', name: 'Rizz God', description: 'Generated 500 lines', icon: '🔥', unlocked: false },
    { id: 'challenger', name: 'Challenge Accepted', description: 'Completed first challenge', icon: '🏆', unlocked: false },
    { id: 'dedicated', name: 'Dedicated', description: 'Completed 10 challenges', icon: '💎', unlocked: false },
];

export const useUserStore = create<UserStore>((set, get) => ({
    xp: 0,
    level: 1,
    linesGenerated: 0,
    linesRated: 0,
    totalRating: 0,
    badges: initialBadges,
    challengesCompleted: 0,
    joinedDate: new Date(),

    addXP: (amount) => {
        const newXP = get().xp + amount;
        const levelInfo = getLevelInfo(newXP);
        set({ xp: newXP, level: levelInfo.level });
        get().saveProfile();
    },

    addLineGenerated: () => {
        const newCount = get().linesGenerated + 1;
        set({ linesGenerated: newCount });

        // Award XP
        get().addXP(10);

        // Check badges
        if (newCount === 1) get().unlockBadge('first_rizz');
        if (newCount === 10) get().unlockBadge('smooth_10');
        if (newCount === 50) get().unlockBadge('master_50');
        if (newCount === 100) get().unlockBadge('legend_100');
        if (newCount === 500) get().unlockBadge('god_500');
    },

    addRating: (rating) => {
        set({
            linesRated: get().linesRated + 1,
            totalRating: get().totalRating + rating,
        });
        get().addXP(rating * 2); // Award XP based on rating
        get().saveProfile();
    },

    unlockBadge: (badgeId) => {
        const badges = get().badges.map((badge) =>
            badge.id === badgeId && !badge.unlocked
                ? { ...badge, unlocked: true, unlockedAt: new Date() }
                : badge
        );
        set({ badges });
        get().addXP(50); // Bonus XP for unlocking badge
        get().saveProfile();
    },

    completeChallenge: () => {
        const newCount = get().challengesCompleted + 1;
        set({ challengesCompleted: newCount });
        get().addXP(100);

        if (newCount === 1) get().unlockBadge('challenger');
        if (newCount === 10) get().unlockBadge('dedicated');

        get().saveProfile();
    },

    loadProfile: async () => {
        try {
            const data = await AsyncStorage.getItem(STORAGE_KEY);
            if (data) {
                const profile: UserProfile = JSON.parse(data);
                set({
                    ...profile,
                    joinedDate: new Date(profile.joinedDate),
                    badges: profile.badges.map((b) => ({
                        ...b,
                        unlockedAt: b.unlockedAt ? new Date(b.unlockedAt) : undefined,
                    })),
                });
            }
        } catch (e) {
            console.error('Failed to load profile', e);
        }
    },

    saveProfile: async () => {
        try {
            const { addXP, addLineGenerated, addRating, unlockBadge, completeChallenge, loadProfile, saveProfile, ...profile } = get();
            await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
        } catch (e) {
            console.error('Failed to save profile', e);
        }
    },
}));
