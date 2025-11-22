'use client';

import { formatDistanceToNow } from 'date-fns';

interface Activity {
    id: number;
    problemId: number;
    actionType: string;
    createdAt: Date;
    username?: string;
    displayName?: string;
    avatarUrl?: string;
}

interface ActivityTimelineProps {
    activities: Activity[];
}

export default function ActivityTimeline({ activities }: ActivityTimelineProps) {
    if (activities.length === 0) {
        return (
            <div className="glass-card p-8 text-center">
                <p className="text-zinc-400">No recent activity</p>
            </div>
        );
    }

    return (
        <div className="space-y-3">
            {activities.map((activity) => (
                <div key={activity.id} className="glass-card p-4">
                    <div className="flex items-start gap-3">
                        {activity.avatarUrl && (
                            <img
                                src={activity.avatarUrl}
                                alt={activity.displayName || activity.username}
                                className="w-10 h-10 rounded-full"
                            />
                        )}
                        {!activity.avatarUrl && (
                            <div className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-white font-bold">
                                {activity.username?.[0].toUpperCase() || '?'}
                            </div>
                        )}
                        <div className="flex-1">
                            <div className="flex items-center gap-2">
                                <span className="font-medium text-white">
                                    {activity.displayName || activity.username || 'User'}
                                </span>
                                <span className="text-zinc-500 text-sm">
                                    {activity.actionType === 'solved' ? 'solved' : 'attempted'}
                                </span>
                                <span className="text-white font-mono">
                                    Problem #{activity.problemId}
                                </span>
                            </div>
                            <p className="text-xs text-zinc-500 mt-1">
                                {formatDistanceToNow(new Date(activity.createdAt), { addSuffix: true })}
                            </p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
