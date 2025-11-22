import { Shuffle, Flag, Settings } from 'lucide-react';

interface SidebarProps {
    onGetRandom: () => void;
    onGiveUp: () => void;
    solved: number;
    total: number;
    loading: boolean;
}

export default function Sidebar({
    onGetRandom,
    onGiveUp,
    solved,
    total,
    loading,
}: SidebarProps) {
    return (
        <aside className="glass-card flex w-72 flex-col gap-4 border-r border-white/10 p-6">
            {/* Stats */}
            <div className="text-center">
                <div className="text-4xl font-black text-gradient">{solved}/{total}</div>
                <div className="text-sm text-zinc-500">Problems Solved</div>
            </div>

            {/* Actions */}
            <div className="space-y-3">
                <button
                    onClick={onGetRandom}
                    disabled={loading}
                    className="w-full gap-2 bg-gradient-to-r from-indigo-600 to-purple-600 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 transition-transform h-12 rounded-xl font-semibold inline-flex items-center justify-center"
                >
                    <Shuffle className="h-5 w-5" />
                    {loading ? 'Loading...' : 'Get Random'}
                </button>

                <button
                    onClick={onGiveUp}
                    className="w-full gap-2 border border-red-500/50 text-red-400 hover:bg-red-500/10 transition-colors h-10 rounded-xl font-medium inline-flex items-center justify-center"
                >
                    <Flag className="h-4 w-4" />
                    Give Up
                </button>
            </div>

            {/* Settings */}
            <div className="mt-auto">
                <button className="w-full h-10 rounded-xl hover:bg-white/5 transition-colors inline-flex items-center justify-center">
                    <Settings className="h-5 w-5" />
                </button>
            </div>
        </aside>
    );
}
