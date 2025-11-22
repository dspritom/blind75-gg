import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { db } from '@/db';
import { profiles, users } from '@/db/schema';
import { eq } from 'drizzle-orm';

// GET /api/profile/setup - Check if user has a profile
// POST /api/profile/setup - Create or update user profile
export async function GET() {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        // Get user from database
        const user = await db
            .select()
            .from(users)
            .where(eq(users.clerkId, userId))
            .limit(1);

        if (user.length === 0) {
            return NextResponse.json({ hasProfile: false });
        }

        // Check if profile exists
        const profile = await db
            .select()
            .from(profiles)
            .where(eq(profiles.userId, user[0].id))
            .limit(1);

        if (profile.length === 0) {
            return NextResponse.json({ hasProfile: false });
        }

        return NextResponse.json({
            hasProfile: true,
            profile: profile[0],
        });
    } catch (error) {
        console.error('Error checking profile:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function POST(request: NextRequest) {
    try {
        const { userId } = await auth();

        if (!userId) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
        }

        const body = await request.json();
        const { username, displayName, bio, avatarUrl } = body;

        if (!username || username.length < 3 || username.length > 50) {
            return NextResponse.json(
                { error: 'Username must be between 3 and 50 characters' },
                { status: 400 }
            );
        }

        // Validate username format (alphanumeric, underscores, hyphens only)
        if (!/^[a-zA-Z0-9_-]+$/.test(username)) {
            return NextResponse.json(
                { error: 'Username can only contain letters, numbers, underscores, and hyphens' },
                { status: 400 }
            );
        }

        // Get or create user in database
        let user = await db
            .select()
            .from(users)
            .where(eq(users.clerkId, userId))
            .limit(1);

        if (user.length === 0) {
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

            user = newUser;
        }

        // Check if username is already taken (excluding current user)
        const existingProfile = await db
            .select()
            .from(profiles)
            .where(eq(profiles.username, username))
            .limit(1);

        if (existingProfile.length > 0 && existingProfile[0].userId !== user[0].id) {
            return NextResponse.json(
                { error: 'Username already taken' },
                { status: 409 }
            );
        }

        // Check if user already has a profile
        const currentProfile = await db
            .select()
            .from(profiles)
            .where(eq(profiles.userId, user[0].id))
            .limit(1);

        if (currentProfile.length > 0) {
            // Update existing profile
            const updatedProfile = await db
                .update(profiles)
                .set({
                    username,
                    displayName,
                    bio,
                    avatarUrl,
                    updatedAt: new Date(),
                })
                .where(eq(profiles.userId, user[0].id))
                .returning();

            return NextResponse.json({ profile: updatedProfile[0] });
        } else {
            // Create new profile
            const newProfile = await db
                .insert(profiles)
                .values({
                    userId: user[0].id,
                    username,
                    displayName,
                    bio,
                    avatarUrl,
                })
                .returning();

            return NextResponse.json({ profile: newProfile[0] });
        }
    } catch (error) {
        console.error('Error creating/updating profile:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
