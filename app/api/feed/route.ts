import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { db } from '@/db';
import { activities, follows, users, profiles } from '@/db/schema';
import { eq, desc, and, inArray } from 'drizzle-orm';
import { sql } from 'drizzle-orm';

export async function GET(request: NextRequest) {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // Get or create current user
        let currentUserData = await db
            .select()
            .from(users)
            .where(eq(users.clerkId, userId))
            .limit(1);

        if (currentUserData.length === 0) {
            // Auto-create user if they don't exist
            const clerkUser = await currentUser();
            if (!clerkUser || !clerkUser.emailAddresses[0]) {
                return NextResponse.json({ error: 'Could not get user info' }, { status: 400 });
            }

            const newUser = await db
                .insert(users)
                .values({
                    clerkId: userId,
                    email: clerkUser.emailAddresses[0].emailAddress,
                    username: clerkUser.username || undefined,
                })
                .returning();

            currentUserData = newUser;
        }

        // Check if user has a profile
        const hasProfile = await db
            .select()
            .from(profiles)
            .where(eq(profiles.userId, currentUserData[0].id))
            .limit(1);

        if (hasProfile.length === 0) {
            return NextResponse.json({
                activities: [],
                message: 'Create your profile first to start following users!',
                needsProfile: true,
            });
        }

        // Get list of users that current user follows
        const following = await db
            .select({ userId: follows.followingId })
            .from(follows)
            .where(eq(follows.followerId, currentUserData[0].id));

        if (following.length === 0) {
            return NextResponse.json({
                activities: [],
                message: 'Follow some users to see their activity!',
            });
        }

        const followingIds = following.map(f => f.userId);

        // Get recent activities from followed users
        const recentActivities = await db
            .select({
                id: activities.id,
                userId: activities.userId,
                problemId: activities.problemId,
                actionType: activities.actionType,
                createdAt: activities.createdAt,
                username: profiles.username,
                displayName: profiles.displayName,
                avatarUrl: profiles.avatarUrl,
            })
            .from(activities)
            .innerJoin(profiles, eq(activities.userId, profiles.userId))
            .where(inArray(activities.userId, followingIds))
            .orderBy(desc(activities.createdAt))
            .limit(50);

        return NextResponse.json({ activities: recentActivities });
    } catch (error) {
        console.error('Error fetching activity feed:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
