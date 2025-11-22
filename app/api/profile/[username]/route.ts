import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/db';
import { profiles, users, userProgress, follows, activities } from '@/db/schema';
import { eq, and, desc } from 'drizzle-orm';
import { sql } from 'drizzle-orm';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ username: string }> }
) {
    try {
        const { username } = await params;

        // Get profile by username
        const profile = await db
            .select()
            .from(profiles)
            .where(eq(profiles.username, username))
            .limit(1);

        if (profile.length === 0) {
            return NextResponse.json({ error: 'Profile not found' }, { status: 404 });
        }

        // Check if profile is public
        if (!profile[0].isPublic) {
            return NextResponse.json({ error: 'Profile is private' }, { status: 403 });
        }

        // Get user progress
        const progress = await db
            .select()
            .from(userProgress)
            .where(eq(userProgress.userId, profile[0].userId))
            .limit(1);

        // Get follower count
        const followerCountResult = await db
            .select({ count: sql<number>`count(*)` })
            .from(follows)
            .where(eq(follows.followingId, profile[0].userId));

        // Get following count
        const followingCountResult = await db
            .select({ count: sql<number>`count(*)` })
            .from(follows)
            .where(eq(follows.followerId, profile[0].userId));

        // Get recent activities (last 10)
        const recentActivities = await db
            .select()
            .from(activities)
            .where(eq(activities.userId, profile[0].userId))
            .orderBy(desc(activities.createdAt))
            .limit(10);

        return NextResponse.json({
            profile: profile[0],
            stats: {
                solvedCount: progress.length > 0 ? (progress[0].solvedProblems as number[]).length : 0,
                currentStreak: progress.length > 0 ? progress[0].currentStreak : 0,
                bestStreak: progress.length > 0 ? progress[0].bestStreak : 0,
                followerCount: Number(followerCountResult[0].count),
                followingCount: Number(followingCountResult[0].count),
            },
            recentActivities: recentActivities.map(activity => ({
                id: activity.id,
                problemId: activity.problemId,
                actionType: activity.actionType,
                createdAt: activity.createdAt,
            })),
        });
    } catch (error) {
        console.error('Error fetching profile:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
