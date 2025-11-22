'use client';

import { useState, useEffect } from 'react';
import { UserButton, ClerkLoaded, ClerkLoading, SignedIn, SignedOut, SignInButton, useUser } from '@clerk/nextjs';
import Link from 'next/link';
import Sidebar from '@/components/randomizer/Sidebar';
import ProblemPanel from '@/components/randomizer/ProblemPanel';
import EditorPanel from '@/components/randomizer/EditorPanel';
import ConsolePanel from '@/components/randomizer/ConsolePanel';
import RevealModal from '@/components/randomizer/RevealModal';
import ConfettiEffect from '@/components/randomizer/ConfettiEffect';
import { useProblem } from '@/hooks/useProblem';
import { getSolved, addSolved, getCurrentStreak, updateStreak, saveCurrentCode } from '@/lib/storage';
import { getFullProblem } from '@/lib/problems';
import type { Language, RevealedData, Problem } from '@/lib/types';

export default function RandomizerPage() {
    const { isSignedIn, isLoaded } = useUser();
    const [showConfetti, setShowConfetti] = useState(false);
    const [revealedData, setRevealedData] = useState<RevealedData | null>(null);

    const { problem, loading, fetchRandomProblem } = useProblem();

    const [code, setCode] = useState('');
    const [language, setLanguage] = useState<Language>('python');
    const [consoleOutput, setConsoleOutput] = useState('Ready to test your solution...');
    const [solved, setSolved] = useState<string[]>([]);
    const [streak, setStreak] = useState(0);

    // Sync with database on mount
    useEffect(() => {
        const syncWithDb = async () => {
            if (!isLoaded || !isSignedIn) return;

            try {
                // 1. Get data from DB
                const res = await fetch('/api/sync');
                if (res.ok) {
                    const dbData = await res.json();

                    // 2. Merge with local data (simple merge: union of solved problems)
                    const localSolved = getSolved();
                    const mergedSolved = Array.from(new Set([...localSolved, ...(dbData.solvedProblems || [])]));

                    // 3. Update local storage if DB had more data
                    if (mergedSolved.length > localSolved.length) {
                        mergedSolved.forEach(id => {
                            if (!localSolved.includes(id)) addSolved(id);
                        });
                        setSolved(mergedSolved);
                    }

                    // 4. Push merged data back to DB
                    await fetch('/api/sync', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            solvedProblems: mergedSolved,
                            attemptedProblems: [], // TODO: Track attempts
                            currentStreak: Math.max(getCurrentStreak(), dbData.currentStreak || 0),
                            bestStreak: Math.max(getCurrentStreak(), dbData.bestStreak || 0), // Simplified
                            lastSolvedDate: new Date().toISOString(),
                        }),
                    });
                }
            } catch (error) {
                console.error('Failed to sync with DB:', error);
            }
        };

        syncWithDb();
    }, [isLoaded, isSignedIn]);

    // Load solved problems and streak on mount (local only first)
    useEffect(() => {
        setSolved(getSolved());
        setStreak(getCurrentStreak());
    }, []);

    // Load code template when language changes
    useEffect(() => {
        if (problem?.codeTemplates?.[language]) {
            setCode(problem.codeTemplates[language]);
        }
    }, [language, problem]);

    // Auto-save code
    useEffect(() => {
        if (problem && code) {
            saveCurrentCode(problem.id, language, code);
        }
    }, [code, problem, language]);

    const handleGetRandom = async () => {
        const newProblem = await fetchRandomProblem();
        if (newProblem) {
            setCode(newProblem.codeTemplates[language] || '');
            setConsoleOutput('Ready to test your solution...');
            setRevealedData(null);
        }
    };

    const handleSubmit = async () => {
        if (!problem) return;

        setConsoleOutput('Submitting...');

        // TODO: Real LeetCode API integration for submission
        // For now, simulate submission
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Mock: 70% chance of AC for demo purposes
        const isAccepted = Math.random() > 0.3;

        if (isAccepted) {
            // Mark as solved
            addSolved(problem.id);
            const newSolved = getSolved();
            setSolved(newSolved);

            // Update streak
            updateStreak();
            const newStreak = getCurrentStreak();
            setStreak(newStreak);

            // Sync to DB if signed in
            if (isSignedIn) {
                try {
                    await fetch('/api/sync', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({
                            solvedProblems: newSolved,
                            attemptedProblems: [],
                            currentStreak: newStreak,
                            bestStreak: newStreak, // Simplified
                            lastSolvedDate: new Date().toISOString(),
                        }),
                    });
                } catch (e) {
                    console.error('Sync failed:', e);
                }
            }

            // Get full problem data from API
            const fullProblem = await getFullProblem(problem.id);
            if (fullProblem) {
                setRevealedData({
                    title: fullProblem.title!,
                    difficulty: fullProblem.difficulty!,
                    tags: fullProblem.tags || [],
                    companies: fullProblem.companies || [],
                });
            }

            setShowConfetti(true);
            setTimeout(() => setShowConfetti(false), 5000);

            setConsoleOutput('✅ Accepted! Solution correct!');
        } else {
            setConsoleOutput('❌ Wrong Answer\n\nTest case failed:\nInput: [2,7,11,15], 9\nExpected: [0,1]\nYour output: [1,0]');
        }
    };

    const handleRun = async () => {
        if (!problem) return;

        setConsoleOutput('Running code...');

        // TODO: Real code execution
        await new Promise(resolve => setTimeout(resolve, 800));

        setConsoleOutput('✅ All sample test cases passed!\n\nTest case 1: Passed\nTest case 2: Passed\nTest case 3: Passed');
    };

    const handleGiveUp = async () => {
        if (problem) {
            const fullProblem = await getFullProblem(problem.id);
            if (fullProblem) {
                setRevealedData({
                    title: fullProblem.title!,
                    difficulty: fullProblem.difficulty!,
                    tags: fullProblem.tags || [],
                    companies: fullProblem.companies || [],
                });
            }
        }
    };

    return (
        <div className="flex h-screen flex-col bg-black text-white">
            <ClerkLoading>
                <div className="flex h-screen items-center justify-center bg-black text-white">
                    <div className="flex flex-col items-center gap-4">
                        <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-500 border-t-transparent" />
                        <p className="text-zinc-400">Loading your profile...</p>
                    </div>
                </div>
            </ClerkLoading>

            <ClerkLoaded>
                {/* Header */}
                <header className="flex h-20 items-center justify-between border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)]/95 px-8 backdrop-blur-xl">
                    <Link href="/" className="text-2xl font-bold font-['Playfair_Display'] text-white tracking-tight hover:text-gray-300 transition-colors">
                        Blind75.gg
                    </Link>
                    <div className="flex items-center gap-8">
                        <div className="flex items-center gap-3 px-4 py-2 bg-[var(--color-bg-elevated)] rounded-xl border border-[var(--color-border-subtle)]">
                            <span className="text-2xl">🔥</span>
                            <div>
                                <div className="text-sm text-[var(--color-text-muted)] font-medium">Streak</div>
                                <div className="text-lg font-bold text-white">{streak} Days</div>
                            </div>
                        </div>
                        <div className="px-4 py-2 bg-[var(--color-bg-elevated)] rounded-xl border border-[var(--color-border-subtle)]">
                            <div className="text-sm text-[var(--color-text-muted)] font-medium">Progress</div>
                            <div className="text-lg font-bold text-white">
                                {solved.length}<span className="text-[var(--color-text-secondary)]">/75</span>
                            </div>
                        </div>

                        <SignedIn>
                            <UserButton
                                afterSignOutUrl="/"
                                appearance={{
                                    elements: {
                                        avatarBox: 'w-10 h-10',
                                    },
                                }}
                            />
                        </SignedIn>

                        <SignedOut>
                            <SignInButton mode="modal">
                                <button className="rounded-lg bg-white/10 px-4 py-2 text-sm font-medium hover:bg-white/20 transition-colors">
                                    Sign In
                                </button>
                            </SignInButton>
                        </SignedOut>
                    </div>
                </header>

                {/* Main Content */}
                <div className="flex flex-1 overflow-hidden">
                    {/* Sidebar */}
                    <Sidebar
                        onGetRandom={handleGetRandom}
                        onGiveUp={handleGiveUp}
                        solved={solved.length}
                        total={75}
                        loading={loading}
                    />

                    {/* Problem Panel */}
                    <div className="flex flex-1 flex-col overflow-hidden lg:flex-row">
                        <ProblemPanel problem={problem} loading={loading} />

                        <div className="flex flex-1 flex-col">
                            <EditorPanel
                                code={code}
                                language={language}
                                onCodeChange={setCode}
                                onLanguageChange={(lang) => setLanguage(lang as Language)}
                            />

                            <ConsolePanel
                                output={consoleOutput}
                                onRun={handleRun}
                                onSubmit={handleSubmit}
                                disabled={!problem || loading}
                            />
                        </div>
                    </div>
                </div>

                {/* Modals & Effects */}
                {showConfetti && <ConfettiEffect />}
                {revealedData && (
                    <RevealModal
                        data={revealedData}
                        onClose={() => setRevealedData(null)}
                    />
                )}
            </ClerkLoaded>
        </div>
    );
}
