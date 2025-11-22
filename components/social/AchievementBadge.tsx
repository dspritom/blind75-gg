'use client';

import { Achievement } from '@/lib/achievements';

interface AchievementBadgeProps {
    achievement: Achievement & { unlockedAt?: Date };
}

export default function AchievementBadge({ achievement }: AchievementBadgeProps) {
    return (
        <div className="glass-card p-4 flex items-center gap-3 hover:border-zinc-700 transition">
            <div className="text-4xl">{achievement.icon}</div>
            <div className="flex-1">
                <h4 className="font-semibold text-white">{achievement.name}</h4>
                <p className="text-sm text-zinc-400">{achievement.description}</p>
                {achievement.unlockedAt && (
                    <p className="text-xs text-zinc-500 mt-1">
                        Unlocked {new Date(achievement.unlockedAt).toLocaleDateString()}
                    </p>
                )}
            </div>
        </div>
    );
}
