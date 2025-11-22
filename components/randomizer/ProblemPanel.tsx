import { Lock } from 'lucide-react';
import type { Problem } from '@/lib/types';

interface ProblemPanelProps {
    problem: Problem | null;
    loading: boolean;
}

export default function ProblemPanel({ problem, loading }: ProblemPanelProps) {
    if (loading) {
        return (
            <div className="w-full space-y-4 border-r border-white/10 bg-black/40 p-8 lg:w-1/2">
                <div className="h-8 w-32 animate-pulse rounded bg-white/10" />
                <div className="h-64 w-full animate-pulse rounded bg-white/10" />
            </div>
        );
    }

    if (!problem) {
        return (
            <div className="flex w-full items-center justify-center border-r border-white/10 bg-black/40 lg:w-1/2">
                <div className="text-center text-zinc-500">
                    <p className="text-lg">Click "Get Random Problem" to start</p>
                    <p className="mt-2 text-sm">Title and difficulty will remain hidden 🔒</p>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full space-y-6 overflow-y-auto border-r border-white/10 bg-black/40 p-8 lg:w-1/2">
            {/* Header */}
            <div>
                <div className="mb-2 flex items-center gap-3">
                    <h2 className="text-3xl font-bold">Problem #{problem.id}</h2>
                    <span className="flex items-center gap-1 rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-400">
                        <Lock className="h-3 w-3" />
                        Title Locked
                    </span>
                </div>
                <p className="text-sm text-zinc-500">
                    Solve or surrender to reveal title & difficulty
                </p>
            </div>

            {/* Problem Statement */}
            <div className="space-y-4">
                <div
                    className="prose prose-invert max-w-none [&_code]:rounded [&_code]:bg-white/10 [&_code]:px-2 [&_code]:py-0.5 [&_code]:text-indigo-400"
                    dangerouslySetInnerHTML={{ __html: problem.statement }}
                />
            </div>

            {/* Examples */}
            {problem.examples.map((example, idx) => (
                <div key={idx} className="rounded-lg bg-white/5 p-4 font-mono text-sm">
                    <div className="mb-2 font-bold text-purple-400">Example {idx + 1}:</div>
                    <div className="space-y-1 text-zinc-300">
                        <div><span className="text-indigo-400">Input:</span> {example.input}</div>
                        <div><span className="text-indigo-400">Output:</span> {example.output}</div>
                        {example.explanation && (
                            <div className="mt-2 text-xs text-zinc-500">
                                Explanation: {example.explanation}
                            </div>
                        )}
                    </div>
                </div>
            ))}

            {/* Constraints */}
            <div className="space-y-2">
                <h3 className="font-semibold text-zinc-300">Constraints:</h3>
                <ul className="list-inside list-disc space-y-1 text-sm text-zinc-400">
                    {problem.constraints.map((constraint, idx) => (
                        <li key={idx}>{constraint}</li>
                    ))}
                </ul>
            </div>
        </div>
    );
}
