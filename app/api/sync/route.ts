import { auth } from '@clerk/nextjs/server';
import { db } from '@/db';
import { userProgress, users } from '@/db/schema';
import { eq } from 'drizzle-orm';

export async function POST(request: Request) {
    const { userId } = await auth();
    if (!userId) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await request.json();
    const { solvedProblems, attemptedProblems, currentStreak, bestStreak, lastSolvedDate } = body;

    // Get or create user
    let user = await db.query.users.findFirst({
        where: eq(users.clerkId, userId),
    });

    if (!user) {
        // In a real app, you'd get the email from Clerk API or webhook
        // For now, we'll use a placeholder or fetch it if needed
        // Since we're just syncing progress, the ID is what matters most
        const newUser = await db.insert(users).values({
            clerkId: userId,
            email: 'placeholder@example.com', // We can update this later via webhook
        }).returning();
        user = newUser[0];
    }

    // Upsert progress
    await db.insert(userProgress).values({
        userId: user.id,
        solvedProblems,
        attemptedProblems,
        currentStreak,
        bestStreak,
        lastSolvedDate,
    }).onConflictDoUpdate({
        target: userProgress.userId,
        set: {
            solvedProblems,
            attemptedProblems,
            currentStreak,
            bestStreak,
            lastSolvedDate,
            updatedAt: new Date(),
        },
    });

    return Response.json({ success: true });
}

export async function GET() {
    const { userId } = await auth();
    if (!userId) return Response.json({ error: 'Unauthorized' }, { status: 401 });

    const user = await db.query.users.findFirst({
        where: eq(users.clerkId, userId),
        with: {
            progress: true,
        },
    });

    if (!user?.progress) {
        return Response.json({
            solvedProblems: [],
            attemptedProblems: [],
            currentStreak: 0,
            bestStreak: 0,
        });
    }

    return Response.json(user.progress);
}
