import { Play, Send } from 'lucide-react';

interface ConsolePanelProps {
    output: string;
    onRun: () => void;
    onSubmit: () => void;
    disabled: boolean;
}

export default function ConsolePanel({
    output,
    onRun,
    onSubmit,
    disabled,
}: ConsolePanelProps) {
    return (
        <div className="flex h-48 flex-col border-t border-white/10 bg-black">
            {/* Output Area */}
            <div className="flex-1 overflow-y-auto p-4 font-mono text-sm">
                <pre className="text-zinc-300 whitespace-pre-wrap">{output}</pre>
            </div>

            {/* Action Bar */}
            <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-4 py-3">
                <button
                    onClick={onRun}
                    disabled={disabled}
                    className="gap-2 rounded-lg bg-white/5 px-4 py-2 text-sm font-medium hover:bg-white/10 disabled:opacity-50 transition-colors inline-flex items-center"
                >
                    <Play className="h-4 w-4" />
                    Run Code
                </button>

                <button
                    onClick={onSubmit}
                    disabled={disabled}
                    className="gap-2 bg-gradient-to-r from-green-600 to-emerald-600 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 transition-transform rounded-lg px-4 py-2 text-sm font-semibold inline-flex items-center"
                >
                    <Send className="h-4 w-4" />
                    Submit
                </button>
            </div>
        </div>
    );
}
