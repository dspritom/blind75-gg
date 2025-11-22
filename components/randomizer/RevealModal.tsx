import type { RevealedData } from '@/lib/types';

interface RevealModalProps {
    data: RevealedData;
    onClose: () => void;
}

const difficultyColors = {
    Easy: 'bg-green-500/20 text-green-400 border-green-500/30',
    Medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    Hard: 'bg-red-500/20 text-red-400 border-red-500/30',
};

export default function RevealModal({ data, onClose }: RevealModalProps) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
            <div className="glass-card max-w-2xl border-green-500/30 p-8 m-4">
                <div className="space-y-6">
                    {/* Header */}
                    <div className="text-center">
                        <h2 className="text-4xl font-black mb-2">
                            🎉 Problem Revealed!
                        </h2>
                        <p className="text-zinc-500 text-sm">You've unlocked the metadata</p>
                    </div>

                    {/* Title & Difficulty */}
                    <div className="text-center">
                        <h3 className="text-3xl font-bold text-gradient mb-3">{data.title}</h3>
                        <span className={`inline-block rounded-full border px-4 py-1 text-sm font-semibold ${difficultyColors[data.difficulty]}`}>
                            {data.difficulty}
                        </span>
                    </div>

                    {/* Tags */}
                    <div>
                        <h4 className="mb-3 text-sm font-semibold text-zinc-400">Topics</h4>
                        <div className="flex flex-wrap gap-2">
                            {data.tags.map((tag) => (
                                <span key={tag} className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 text-sm">
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Companies */}
                    {data.companies.length > 0 && (
                        <div>
                            <h4 className="mb-3 text-sm font-semibold text-zinc-400">Companies</h4>
                            <div className="flex flex-wrap gap-2">
                                {data.companies.slice(0, 5).map((company) => (
                                    <span key={company} className="rounded-lg bg-indigo-500/20 px-3 py-1 text-sm text-indigo-400 border border-indigo-500/30">
                                        {company}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Close Button */}
                    <button
                        onClick={onClose}
                        className="w-full rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-3 font-semibold hover:scale-105 transition-transform"
                    >
                        Next Problem →
                    </button>
                </div>
            </div>
        </div>
    );
}
