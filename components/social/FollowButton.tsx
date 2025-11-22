'use client';

import { useState } from 'react';

interface FollowButtonProps {
    targetUsername: string;
    isFollowing: boolean;
    onFollowChange?: (isFollowing: boolean) => void;
}

export default function FollowButton({ targetUsername, isFollowing: initialIsFollowing, onFollowChange }: FollowButtonProps) {
    const [isFollowing, setIsFollowing] = useState(initialIsFollowing);
    const [isLoading, setIsLoading] = useState(false);

    const handleToggleFollow = async () => {
        setIsLoading(true);

        try {
            if (isFollowing) {
                // Unfollow
                const response = await fetch(`/api/follow?username=${targetUsername}`, {
                    method: 'DELETE',
                });

                if (response.ok) {
                    setIsFollowing(false);
                    onFollowChange?.(false);
                }
            } else {
                // Follow
                const response = await fetch('/api/follow', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ targetUsername }),
                });

                if (response.ok) {
                    setIsFollowing(true);
                    onFollowChange?.(true);
                }
            }
        } catch (error) {
            console.error('Error toggling follow:', error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <button
            onClick={handleToggleFollow}
            disabled={isLoading}
            className={`
                px-4 py-2 rounded-lg font-medium text-sm transition-colors
                ${isFollowing
                    ? 'bg-zinc-800 text-white hover:bg-zinc-700 border border-zinc-700'
                    : 'bg-white text-black hover:bg-zinc-200'
                }
                disabled:opacity-50 disabled:cursor-not-allowed
            `}
        >
            {isLoading ? '...' : isFollowing ? 'Following' : 'Follow'}
        </button>
    );
}
