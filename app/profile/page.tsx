'use client';

import { useUser } from '@clerk/nextjs';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Trophy, Calendar, Code2, Flame } from 'lucide-react';

interface UserProgress {
    solvedProblems: number[];
    attemptedProblems: number[];
    currentStreak: number;
    bestStreak: number;
    lastSolvedDate: string | null;
}

export default function ProfilePage() {
    const { user, isLoaded } = useUser();
    const [progress, setProgress] = useState<UserProgress | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchProgress = async () => {
            if (!user) return;
            try {
                const res = await fetch('/api/sync');
                if (res.ok) {
                    const data = await res.json();
                    setProgress(data);
                }
            } catch (error) {
                console.error('Failed to fetch progress:', error);
            } finally {
                setLoading(false);
            }
        };

        if (isLoaded && user) {
            fetchProgress();
        }
    }, [isLoaded, user]);

    if (!isLoaded || loading) {
        return (
            <div className="flex h-screen items-center justify-center bg-black text-white">
                <div className="text-zinc-400">Loading profile...</div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white">
            <header className="border-b border-white/10 bg-black/80 backdrop-blur-lg">
                <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
                    <Link href="/randomizer" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors">
                        <ArrowLeft className="h-4 w-4" />
                        Back to Randomizer
                    </Link>
                    <h1 className="text-xl font-bold">Profile</h1>
                    <div className="w-24" /> {/* Spacer */}
                </div>
            </header>

            <main className="mx-auto max-w-5xl p-6">
                <div className="mb-12 flex items-center gap-6">
                    <img
                        src={user?.imageUrl}
                        alt={user?.fullName || 'User'}
                        className="h-24 w-24 rounded-full border-4 border-zinc-900"
                    />
                    <div>
                        <h2 className="text-3xl font-bold">{user?.fullName}</h2>
                        <p className="text-zinc-400">@{user?.username || user?.firstName?.toLowerCase()}</p>
                        <p className="mt-2 text-sm text-zinc-500">Joined {user?.createdAt?.toLocaleDateString()}</p>
                    </div>
                </div>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    <StatCard
                        icon={<Code2 className="h-6 w-6 text-blue-500" />}
                        label="Problems Solved"
                        value={progress?.solvedProblems?.length || 0}
                        subtext="/ 75 Total"
                    />
                    <StatCard
                        icon={<Flame className="h-6 w-6 text-orange-500" />}
                        label="Current Streak"
                        value={progress?.currentStreak || 0}
                        subtext="Days"
                    />
                    <StatCard
                        icon={<Trophy className="h-6 w-6 text-yellow-500" />}
                        label="Best Streak"
                        value={progress?.bestStreak || 0}
                        subtext="Days"
                    />
                    <StatCard
                        icon={<Calendar className="h-6 w-6 text-purple-500" />}
                        label="Last Active"
                        value={progress?.lastSolvedDate ? new Date(progress.lastSolvedDate).toLocaleDateString() : 'Never'}
                        subtext="Keep it up!"
                    />
                </div>

                {/* Recent Activity or Detailed Stats could go here */}
            </main>
        </div>
    );
}

function StatCard({ icon, label, value, subtext }: { icon: React.ReactNode, label: string, value: string | number, subtext: string }) {
    return (
        <div className="rounded-xl border border-white/10 bg-zinc-900/50 p-6 backdrop-blur-sm">
            <div className="mb-4 flex items-center gap-3">
                <div className="rounded-lg bg-zinc-800 p-2">
                    {icon}
                </div>
                <span className="text-sm font-medium text-zinc-400">{label}</span>
            </div>
            <div className="flex items-baseline gap-2">
                <span className="text-3xl font-bold">{value}</span>
                <span className="text-sm text-zinc-500">{subtext}</span>
            </div>
        </div>
    );
}
