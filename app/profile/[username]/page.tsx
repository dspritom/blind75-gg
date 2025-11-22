'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { useUser } from '@clerk/nextjs';
import FollowButton from '@/components/social/FollowButton';
import ActivityTimeline from '@/components/social/ActivityTimeline';

interface ProfileData {
    profile: {
        username: string;
        displayName?: string;
        bio?: string;
        avatarUrl?: string;
    };
    stats: {
        solvedCount: number;
        currentStreak: number;
        bestStreak: number;
        followerCount: number;
        followingCount: number;
    };
    recentActivities: any[];
}

export default function ProfilePage() {
    const params = useParams();
    const username = params.username as string;
    const { user } = useUser();
    const [profileData, setProfileData] = useState<ProfileData | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [isFollowing, setIsFollowing] = useState(false);

    const isOwnProfile = user && profileData?.profile.username === user.username;

    useEffect(() => {
        async function fetchProfile() {
            try {
                const response = await fetch(`/api/profile/${username}`);

                if (!response.ok) {
                    if (response.status === 404) {
                        setError('Profile not found');
                    } else if (response.status === 403) {
                        setError('This profile is private');
                    } else {
                        setError('Failed to load profile');
                    }
                    setIsLoading(false);
                    return;
                }

                const data = await response.json();
                setProfileData(data);
                setIsLoading(false);
            } catch (err) {
                setError('Failed to load profile');
                setIsLoading(false);
            }
        }

        fetchProfile();
    }, [username]);

    if (isLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-zinc-950">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-white border-t-transparent" />
            </div>
        );
    }

    if (error || !profileData) {
        return (
            <div className="min-h-screen bg-zinc-950 py-16 px-4">
                <div className="container mx-auto max-w-4xl">
                    <div className="glass-card p-8 text-center">
                        <h1 className="text-2xl font-bold text-white mb-2">❌ {error}</h1>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-zinc-950 py-16 px-4">
            <div className="container mx-auto max-w-4xl space-y-6">
                {/* Profile Header */}
                <div className="glass-card p-8">
                    <div className="flex items-start gap-6">
                        {profileData.profile.avatarUrl ? (
                            <img
                                src={profileData.profile.avatarUrl}
                                alt={profileData.profile.displayName || profileData.profile.username}
                                className="w-24 h-24 rounded-full"
                            />
                        ) : (
                            <div className="w-24 h-24 rounded-full bg-zinc-800 flex items-center justify-center text-white text-3xl font-bold">
                                {profileData.profile.username[0].toUpperCase()}
                            </div>
                        )}

                        <div className="flex-1">
                            <div className="flex items-center gap-4 mb-2">
                                <h1 className="text-3xl font-bold text-white">
                                    {profileData.profile.displayName || profileData.profile.username}
                                </h1>
                                {!isOwnProfile && user && (
                                    <FollowButton
                                        targetUsername={profileData.profile.username}
                                        isFollowing={isFollowing}
                                        onFollowChange={setIsFollowing}
                                    />
                                )}
                            </div>
                            <p className="text-zinc-400 mb-4">@{profileData.profile.username}</p>
                            {profileData.profile.bio && (
                                <p className="text-zinc-300 mb-4">{profileData.profile.bio}</p>
                            )}

                            {/* Stats */}
                            <div className="flex gap-6 text-sm">
                                <div>
                                    <span className="font-bold text-white">{profileData.stats.solvedCount}/75</span>
                                    <span className="text-zinc-400 ml-1">Solved</span>
                                </div>
                                <div>
                                    <span className="font-bold text-white">{profileData.stats.currentStreak}</span>
                                    <span className="text-zinc-400 ml-1">Day Streak</span>
                                </div>
                                <div>
                                    <span className="font-bold text-white">{profileData.stats.followerCount}</span>
                                    <span className="text-zinc-400 ml-1">Followers</span>
                                </div>
                                <div>
                                    <span className="font-bold text-white">{profileData.stats.followingCount}</span>
                                    <span className="text-zinc-400 ml-1">Following</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="glass-card p-8">
                    <h2 className="text-2xl font-bold text-white mb-6">Recent Activity</h2>
                    <ActivityTimeline activities={profileData.recentActivities} />
                </div>
            </div>
        </div>
    );
}
