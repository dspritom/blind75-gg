// Achievement definitions and checking logic

export interface Achievement {
    id: string;
    name: string;
    description: string;
    icon: string;
    category: 'solving' | 'streaks' | 'social' | 'milestones';
}

export const ACHIEVEMENTS: Record<string, Achievement> = {
    // Solving Achievements
    FIRST_SOLVE: {
        id: 'first_solve',
        name: 'First Blood',
        description: 'Solve your first Blind 75 problem',
        icon: '🎯',
        category: 'solving',
    },
    TEN_SOLVED: {
        id: 'ten_solved',
        name: 'Getting Started',
        description: 'Solve 10 problems',
        icon: '🔟',
        category: 'solving',
    },
    TWENTY_FIVE_SOLVED: {
        id: 'twenty_five_solved',
        name: 'Quarter Master',
        description: 'Solve 25 problems',
        icon: '🪙',
        category: 'solving',
    },
    FIFTY_SOLVED: {
        id: 'fifty_solved',
        name: 'Halfway There',
        description: 'Solve 50 problems',
        icon: '⚡',
        category: 'solving',
    },
    ALL_SOLVED: {
        id: 'all_solved',
        name: 'Blind75 Completionist',
        description: 'Solve all 75 problems',
        icon: '👑',
        category: 'milestones',
    },

    // Streak Achievements
    STREAK_3: {
        id: 'streak_3',
        name: '3-Day Streak',
        description: 'Solve at least one problem for 3 days in a row',
        icon: '🔥',
        category: 'streaks',
    },
    STREAK_7: {
        id: 'streak_7',
        name: 'Week Warrior',
        description: 'Maintain a 7-day streak',
        icon: '📅',
        category: 'streaks',
    },
    STREAK_30: {
        id: 'streak_30',
        name: 'Month Master',
        description: 'Maintain a 30-day streak',
        icon: '💪',
        category: 'streaks',
    },
    STREAK_100: {
        id: 'streak_100',
        name: 'Centurion',
        description: 'Maintain a 100-day streak',
        icon: '🏆',
        category: 'streaks',
    },

    // Social Achievements
    FIRST_FOLLOWER: {
        id: 'first_follower',
        name: 'Popular',
        description: 'Get your first follower',
        icon: '👤',
        category: 'social',
    },
    TEN_FOLLOWERS: {
        id: 'ten_followers',
        name: 'Influencer',
        description: 'Gain 10 followers',
        icon: '👥',
        category: 'social',
    },
    FOLLOW_SOMEONE: {
        id: 'follow_someone',
        name: 'Networker',
        description: 'Follow another user',
        icon: '🤝',
        category: 'social',
    },
};

export interface UserStats {
    solvedCount: number;
    currentStreak: number;
    bestStreak: number;
    followerCount?: number;
    followingCount?: number;
}

/**
 * Check which achievements should be unlocked based on user stats
 * Returns array of achievement IDs that should be newly unlocked
 */
export function checkNewAchievements(
    stats: UserStats,
    existingAchievements: string[]
): string[] {
    const newAchievements: string[] = [];

    // Solving achievements
    if (stats.solvedCount >= 1 && !existingAchievements.includes('first_solve')) {
        newAchievements.push('first_solve');
    }
    if (stats.solvedCount >= 10 && !existingAchievements.includes('ten_solved')) {
        newAchievements.push('ten_solved');
    }
    if (stats.solvedCount >= 25 && !existingAchievements.includes('twenty_five_solved')) {
        newAchievements.push('twenty_five_solved');
    }
    if (stats.solvedCount >= 50 && !existingAchievements.includes('fifty_solved')) {
        newAchievements.push('fifty_solved');
    }
    if (stats.solvedCount >= 75 && !existingAchievements.includes('all_solved')) {
        newAchievements.push('all_solved');
    }

    // Streak achievements
    if (stats.currentStreak >= 3 && !existingAchievements.includes('streak_3')) {
        newAchievements.push('streak_3');
    }
    if (stats.currentStreak >= 7 && !existingAchievements.includes('streak_7')) {
        newAchievements.push('streak_7');
    }
    if (stats.currentStreak >= 30 && !existingAchievements.includes('streak_30')) {
        newAchievements.push('streak_30');
    }
    if (stats.currentStreak >= 100 && !existingAchievements.includes('streak_100')) {
        newAchievements.push('streak_100');
    }

    // Social achievements
    if (stats.followerCount && stats.followerCount >= 1 && !existingAchievements.includes('first_follower')) {
        newAchievements.push('first_follower');
    }
    if (stats.followerCount && stats.followerCount >= 10 && !existingAchievements.includes('ten_followers')) {
        newAchievements.push('ten_followers');
    }
    if (stats.followingCount && stats.followingCount >= 1 && !existingAchievements.includes('follow_someone')) {
        newAchievements.push('follow_someone');
    }

    return newAchievements;
}

/**
 * Get all achievements that a user has unlocked
 */
export function getUnlockedAchievements(achievementIds: string[]): Achievement[] {
    return achievementIds.map(id => ACHIEVEMENTS[id.toUpperCase()]).filter(Boolean);
}
