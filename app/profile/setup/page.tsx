'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import Link from 'next/link';

export default function ProfileSetupPage() {
    const router = useRouter();
    const { isLoaded, isSignedIn } = useUser();
    const [username, setUsername] = useState('');
    const [displayName, setDisplayName] = useState('');
    const [bio, setBio] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (isLoaded && !isSignedIn) {
            router.push('/sign-in');
        }
    }, [isLoaded, isSignedIn, router]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsSubmitting(true);

        try {
            const response = await fetch('/api/profile/setup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, displayName, bio }),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.error || 'Failed to create profile');
                setIsSubmitting(false);
                return;
            }

            // Redirect to profile page
            router.push(`/profile/${username}`);
        } catch (err) {
            console.error('Profile setup error:', err);
            setError('Something went wrong. Please try again.');
            setIsSubmitting(false);
        }
    };

    if (!isLoaded || !isSignedIn) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-zinc-950">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-white border-t-transparent" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-zinc-950 py-16 px-4">
            <div className="container mx-auto max-w-2xl">
                <Link href="/" className="inline-block mb-6 text-zinc-400 hover:text-white transition-colors">
                    ← Back to Home
                </Link>
                <div className="glass-card p-8">
                    <h1 className="text-3xl font-bold text-white mb-2">Setup Your Profile</h1>
                    <p className="text-zinc-400 mb-8">
                        Create your unique profile to connect with other grinders
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="bg-red-500/10 border border-red-500 rounded-lg p-4 text-red-400 text-sm">
                                {error}
                            </div>
                        )}

                        <div>
                            <label htmlFor="username" className="block text-sm font-medium text-zinc-300 mb-2">
                                Username *
                            </label>
                            <input
                                type="text"
                                id="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_-]/g, ''))}
                                placeholder="johndoe"
                                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-700"
                                required
                                minLength={3}
                                maxLength={50}
                            />
                            <p className="text-xs text-zinc-500 mt-2">
                                3-50 characters. Letters, numbers, underscores, and hyphens only.
                            </p>
                        </div>

                        <div>
                            <label htmlFor="displayName" className="block text-sm font-medium text-zinc-300 mb-2">
                                Display Name
                            </label>
                            <input
                                type="text"
                                id="displayName"
                                value={displayName}
                                onChange={(e) => setDisplayName(e.target.value)}
                                placeholder="John Doe"
                                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-700"
                                maxLength={100}
                            />
                            <p className="text-xs text-zinc-500 mt-2">
                                Your public name (optional)
                            </p>
                        </div>

                        <div>
                            <label htmlFor="bio" className="block text-sm font-medium text-zinc-300 mb-2">
                                Bio
                            </label>
                            <textarea
                                id="bio"
                                value={bio}
                                onChange={(e) => setBio(e.target.value)}
                                placeholder="Tell us about yourself..."
                                rows={4}
                                className="w-full px-4 py-3 bg-zinc-900 border border-zinc-800 rounded-lg text-white placeholder-zinc-500 focus:outline-none focus:border-zinc-700 resize-none"
                                maxLength={500}
                            />
                            <p className="text-xs text-zinc-500 mt-2">
                                {bio.length}/500 characters
                            </p>
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting || username.length < 3}
                            className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? 'Creating Profile...' : 'Create Profile'}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}
