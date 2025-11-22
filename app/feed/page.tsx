'use client';

import { useEffect, useState } from 'react';
import { useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';
import ActivityTimeline from '@/components/social/ActivityTimeline';
import Link from 'next/link';

interface FeedData {
    activities?: any[];
    message?: string;
    error?: string;
}

export default function FeedPage() {
    const { isLoaded, isSignedIn } = useUser();
    const router = useRouter();
    const [feedData, setFeedData] = useState<FeedData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (isLoaded && !isSignedIn) {
            router.push('/sign-in');
            return;
        }

        async function fetchFeed() {
            try {
                console.log('Fetching feed...');
                const response = await fetch('/api/feed');
                const data = await response.json();

                console.log('Feed response:', response.status, data);

                if (!response.ok) {
                    console.error('Feed API error:', data);
                    setError(data.error || 'Failed to load feed');
                } else {
                    setFeedData(data);
                }
                setIsLoading(false);
            } catch (error) {
                console.error('Failed to fetch feed:', error);
                setError('Failed to load feed. Please try again.');
                setIsLoading(false);
            }
        }

        if (isLoaded && isSignedIn) {
            fetchFeed();
        }
    }, [isLoaded, isSignedIn, router]);

    if (!isLoaded || isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-zinc-950">
                <div className="flex flex-col items-center gap-4">
                    <div className="h-12 w-12 animate-spin rounded-full border-4 border-white border-t-transparent" />
                    <p className="text-zinc-400">Loading feed...</p>
                </div>
            </div>
        );
    }

    if (!isSignedIn) {
        return null;
    }

    return (
        <div className="min-h-screen bg-zinc-950 py-16 px-4">
            <div className="container mx-auto max-w-3xl">
                <Link href="/" className="inline-block mb-6 text-zinc-400 hover:text-white transition-colors">
                    ← Back to Home
                </Link>
                <div className="mb-8">
                    <h1 className="text-4xl font-bold text-white mb-2">Activity Feed</h1>
                    <p className="text-zinc-400">See what people you follow are grinding on</p>
                </div>

                {error && (
                    <div className="glass-card p-8 text-center mb-6">
                        <div className="text-6xl mb-4">⚠️</div>
                        <h2 className="text-2xl font-bold text-white mb-2">Error Loading Feed</h2>
                        <p className="text-zinc-400 mb-6">{error}</p>
                        <div className="flex gap-4 justify-center">
                            <Link href="/profile/setup" className="btn-primary">
                                Setup Your Profile
                            </Link>
                            <button onClick={() => window.location.reload()} className="btn-secondary">
                                Retry
                            </button>
                        </div>
                    </div>
                )}

                {!error && feedData?.message && feedData.activities?.length === 0 && (
                    <div className="glass-card p-8 text-center">
                        <div className="text-6xl mb-4">👥</div>
                        <h2 className="text-2xl font-bold text-white mb-2">{feedData.message}</h2>
                        <p className="text-zinc-400 mb-6">
                            Discover other grinders and follow them to see their progress here.
                        </p>
                        <Link href="/profile/setup" className="btn-primary">
                            Setup Your Profile
                        </Link>
                    </div>
                )}

                {!error && feedData?.activities && feedData.activities.length > 0 && (
                    <ActivityTimeline activities={feedData.activities} />
                )}
            </div>
        </div>
    );
}
