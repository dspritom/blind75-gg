'use client';

import Editor from '@monaco-editor/react';

const LANGUAGES = [
    { value: 'python', label: 'Python' },
    { value: 'javascript', label: 'JavaScript' },
    { value: 'typescript', label: 'TypeScript' },
    { value: 'java', label: 'Java' },
    { value: 'cpp', label: 'C++' },
    { value: 'go', label: 'Go' },
];

interface EditorPanelProps {
    code: string;
    language: string;
    onCodeChange: (code: string) => void;
    onLanguageChange: (lang: string) => void;
}

export default function EditorPanel({
    code,
    language,
    onCodeChange,
    onLanguageChange,
}: EditorPanelProps) {
    return (
        <div className="flex flex-1 flex-col overflow-hidden">
            {/* Top Bar */}
            <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-4 py-2">
                <span className="text-sm text-zinc-500">Code Editor</span>

                <select
                    value={language}
                    onChange={(e) => onLanguageChange(e.target.value)}
                    className="rounded-lg bg-white/5 px-3 py-1.5 text-sm text-zinc-300 outline-none ring-1 ring-white/10 focus:ring-indigo-500"
                >
                    {LANGUAGES.map((lang) => (
                        <option key={lang.value} value={lang.value}>
                            {lang.label}
                        </option>
                    ))}
                </select>
            </div>

            {/* Monaco Editor */}
            <div className="flex-1">
                <Editor
                    height="100%"
                    language={language}
                    value={code}
                    onChange={(value) => onCodeChange(value || '')}
                    theme="vs-dark"
                    options={{
                        fontSize: 14,
                        fontFamily: "'Fira Code', 'Courier New', monospace",
                        fontLigatures: true,
                        minimap: { enabled: false },
                        scrollBeyondLastLine: false,
                        lineNumbers: 'on',
                        renderWhitespace: 'selection',
                        tabSize: 2,
                        automaticLayout: true,
                    }}
                />
            </div>
        </div>
    );
}
