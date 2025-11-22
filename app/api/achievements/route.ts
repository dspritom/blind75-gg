import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db } from '@/db';
import { achievements, userProgress, follows, users } from '@/db/schema';
import { eq } from 'drizzle-orm';
import { sql } from 'drizzle-orm';
import { checkNewAchievements, ACHIEVEMENTS, getUnlockedAchievements } from '@/lib/achievements';

export async function GET() {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // Get current user
        const currentUser = await db
            .select()
            .from(users)
            .where(eq(users.clerkId, userId))
            .limit(1);

        if (currentUser.length === 0) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        // Get user's achievements
        const userAchievements = await db
            .select()
            .from(achievements)
            .where(eq(achievements.userId, currentUser[0].id));

        const achievementDetails = userAchievements.map(a => ({
            ...ACHIEVEMENTS[a.achievementType.toUpperCase()],
            unlockedAt: a.unlockedAt,
        }));

        return NextResponse.json({ achievements: achievementDetails });
    } catch (error) {
        console.error('Error fetching achievements:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

// POST /api/achievements - Check and unlock new achievements
export async function POST() {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // Get current user
        const currentUser = await db
            .select()
            .from(users)
            .where(eq(users.clerkId, userId))
            .limit(1);

        if (currentUser.length === 0) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        // Get user stats
        const progress = await db
            .select()
            .from(userProgress)
            .where(eq(userProgress.userId, currentUser[0].id))
            .limit(1);

        // Get follower count
        const followerCountResult = await db
            .select({ count: sql<number>`count(*)` })
            .from(follows)
            .where(eq(follows.followingId, currentUser[0].id));

        // Get following count
        const followingCountResult = await db
            .select({ count: sql<number>`count(*)` })
            .from(follows)
            .where(eq(follows.followerId, currentUser[0].id));

        const stats = {
            solvedCount: progress.length > 0 ? (progress[0].solvedProblems as number[]).length : 0,
            currentStreak: progress.length > 0 ? progress[0].currentStreak || 0 : 0,
            bestStreak: progress.length > 0 ? progress[0].bestStreak || 0 : 0,
            followerCount: Number(followerCountResult[0].count),
            followingCount: Number(followingCountResult[0].count),
        };

        // Get existing achievements
        const existingAchievements = await db
            .select({ type: achievements.achievementType })
            .from(achievements)
            .where(eq(achievements.userId, currentUser[0].id));

        const existingTypes = existingAchievements.map(a => a.type);

        // Check for new achievements
        const newAchievements = checkNewAchievements(stats, existingTypes);

        // Insert new achievements
        if (newAchievements.length > 0) {
            await db.insert(achievements).values(
                newAchievements.map(type => ({
                    userId: currentUser[0].id,
                    achievementType: type,
                }))
            );

            const unlockedDetails = getUnlockedAchievements(newAchievements);

            return NextResponse.json({
                newAchievements: unlockedDetails,
                message: `Unlocked ${newAchievements.length} new achievement(s)!`,
            });
        }

        return NextResponse.json({ newAchievements: [], message: 'No new achievements' });
    } catch (error) {
        console.error('Error checking achievements:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
