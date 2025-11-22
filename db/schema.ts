import { pgTable, serial, text, integer, timestamp, boolean, jsonb } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const users = pgTable('users', {
    id: serial('id').primaryKey(),
    clerkId: text('clerk_id').notNull().unique(),
    email: text('email').notNull(),
    username: text('username'),
    createdAt: timestamp('created_at').defaultNow(),
});

export const usersRelations = relations(users, ({ one }) => ({
    progress: one(userProgress, {
        fields: [users.id],
        references: [userProgress.userId],
    }),
}));

export const submissions = pgTable('submissions', {
    id: serial('id').primaryKey(),
    userId: integer('user_id').references(() => users.id),
    problemId: integer('problem_id').notNull(),
    language: text('language').notNull(),
    code: text('code'),
    status: text('status'), // 'AC', 'WA', 'TLE', etc.
    submittedAt: timestamp('submitted_at').defaultNow(),
});

export const userProgress = pgTable('user_progress', {
    id: serial('id').primaryKey(),
    userId: integer('user_id').references(() => users.id).unique(),
    solvedProblems: jsonb('solved_problems').$type<number[]>().default([]),
    attemptedProblems: jsonb('attempted_problems').$type<number[]>().default([]),
    currentStreak: integer('current_streak').default(0),
    bestStreak: integer('best_streak').default(0),
    lastSolvedDate: text('last_solved_date'),
    updatedAt: timestamp('updated_at').defaultNow(),
});

export const userProgressRelations = relations(userProgress, ({ one }) => ({
    user: one(users, {
        fields: [userProgress.userId],
        references: [users.id],
    }),
}));

// Social Features Tables

export const profiles = pgTable('profiles', {
    id: serial('id').primaryKey(),
    userId: integer('user_id').references(() => users.id).unique().notNull(),
    username: text('username').unique().notNull(),
    displayName: text('display_name'),
    bio: text('bio'),
    avatarUrl: text('avatar_url'),
    isPublic: boolean('is_public').default(true),
    createdAt: timestamp('created_at').defaultNow(),
    updatedAt: timestamp('updated_at').defaultNow(),
});

export const profilesRelations = relations(profiles, ({ one }) => ({
    user: one(users, {
        fields: [profiles.userId],
        references: [users.id],
    }),
}));

export const follows = pgTable('follows', {
    id: serial('id').primaryKey(),
    followerId: integer('follower_id').references(() => users.id).notNull(),
    followingId: integer('following_id').references(() => users.id).notNull(),
    createdAt: timestamp('created_at').defaultNow(),
});

export const followsRelations = relations(follows, ({ one }) => ({
    follower: one(users, {
        fields: [follows.followerId],
        references: [users.id],
    }),
    following: one(users, {
        fields: [follows.followingId],
        references: [users.id],
    }),
}));

export const activities = pgTable('activities', {
    id: serial('id').primaryKey(),
    userId: integer('user_id').references(() => users.id).notNull(),
    problemId: integer('problem_id').notNull(),
    actionType: text('action_type').notNull(), // 'solved', 'attempted', 'gave_up'
    metadata: jsonb('metadata'), // Extra data like time taken, language used
    createdAt: timestamp('created_at').defaultNow(),
});

export const activitiesRelations = relations(activities, ({ one }) => ({
    user: one(users, {
        fields: [activities.userId],
        references: [users.id],
    }),
}));

export const achievements = pgTable('achievements', {
    id: serial('id').primaryKey(),
    userId: integer('user_id').references(() => users.id).notNull(),
    achievementType: text('achievement_type').notNull(), // 'first_solve', 'streak_7', etc.
    unlockedAt: timestamp('unlocked_at').defaultNow(),
});

export const achievementsRelations = relations(achievements, ({ one }) => ({
    user: one(users, {
        fields: [achievements.userId],
        references: [users.id],
    }),
}));

