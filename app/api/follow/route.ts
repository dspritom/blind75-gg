import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db } from '@/db';
import { follows, users } from '@/db/schema';
import { eq, and } from 'drizzle-orm';

// POST /api/follow - Follow a user
// DELETE /api/follow - Unfollow a user
export async function POST(request: NextRequest) {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const { targetUsername } = body;

        if (!targetUsername) {
            return NextResponse.json({ error: 'Target username required' }, { status: 400 });
        }

        // Get current user ID
        const currentUser = await db
            .select()
            .from(users)
            .where(eq(users.clerkId, userId))
            .limit(1);

        if (currentUser.length === 0) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        // Get target user ID by username (through profiles)
        const targetUserResult = await db.execute(
            sql`
                SELECT u.id 
                FROM users u 
                JOIN profiles p ON u.id = p.user_id 
                WHERE p.username = ${targetUsername}
                LIMIT 1
            `
        );

        if (targetUserResult.rows.length === 0) {
            return NextResponse.json({ error: 'Target user not found' }, { status: 404 });
        }

        const targetUserId = targetUserResult.rows[0].id as number;

        // Can't follow yourself
        if (currentUser[0].id === targetUserId) {
            return NextResponse.json({ error: 'Cannot follow yourself' }, { status: 400 });
        }

        // Check if already following
        const existingFollow = await db
            .select()
            .from(follows)
            .where(
                and(
                    eq(follows.followerId, currentUser[0].id),
                    eq(follows.followingId, targetUserId)
                )
            )
            .limit(1);

        if (existingFollow.length > 0) {
            return NextResponse.json({ error: 'Already following this user' }, { status: 409 });
        }

        // Create follow relationship
        const newFollow = await db
            .insert(follows)
            .values({
                followerId: currentUser[0].id,
                followingId: targetUserId,
            })
            .returning();

        return NextResponse.json({ follow: newFollow[0] });
    } catch (error) {
        console.error('Error following user:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function DELETE(request: NextRequest) {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const { searchParams } = new URL(request.url);
        const targetUsername = searchParams.get('username');

        if (!targetUsername) {
            return NextResponse.json({ error: 'Target username required' }, { status: 400 });
        }

        // Get current user ID
        const currentUser = await db
            .select()
            .from(users)
            .where(eq(users.clerkId, userId))
            .limit(1);

        if (currentUser.length === 0) {
            return NextResponse.json({ error: 'User not found' }, { status: 404 });
        }

        // Get target user ID
        const targetUserResult = await db.execute(
            sql`
                SELECT u.id 
                FROM users u 
                JOIN profiles p ON u.id = p.user_id 
                WHERE p.username = ${targetUsername}
                LIMIT 1
            `
        );

        if (targetUserResult.rows.length === 0) {
            return NextResponse.json({ error: 'Target user not found' }, { status: 404 });
        }

        const targetUserId = targetUserResult.rows[0].id as number;

        // Delete follow relationship
        await db
            .delete(follows)
            .where(
                and(
                    eq(follows.followerId, currentUser[0].id),
                    eq(follows.followingId, targetUserId)
                )
            );

        return NextResponse.json({ success: true });
    } catch (error) {
        console.error('Error unfollowing user:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
