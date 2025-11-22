export default function LivePreview() {
    return (
        <section className="relative z-10 px-4 py-24">
            <div className="container mx-auto max-w-5xl">
                <h2 className="mb-12 text-center text-4xl font-bold md:text-5xl">
                    The Experience
                </h2>

                {/* Mock Editor */}
                <div className="glass-card overflow-hidden">
                    {/* Header Bar */}
                    <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.02] px-6 py-4">
                        <div className="flex items-center gap-4">
                            <span className="text-lg font-bold text-zinc-400">Problem #42</span>
                            <span className="text-xs text-zinc-600">● Title Hidden</span>
                        </div>

                        <select className="rounded-lg bg-white/5 px-3 py-1.5 text-sm text-zinc-300 outline-none ring-1 ring-white/10">
                            <option>Python</option>
                            <option>JavaScript</option>
                            <option>TypeScript</option>
                            <option>Java</option>
                            <option>C++</option>
                        </select>
                    </div>

                    {/* Problem Statement */}
                    <div className="border-b border-white/10 bg-black/40 p-6">
                        <p className="mb-4 text-zinc-300">
                            Given an array of integers <code className="rounded bg-white/10 px-2 py-0.5 text-indigo-400">nums</code> and
                            an integer <code className="rounded bg-white/10 px-2 py-0.5 text-indigo-400">target</code>, return indices of
                            the two numbers such that they add up to <code className="rounded bg-white/10 px-2 py-0.5 text-indigo-400">target</code>.
                        </p>

                        <div className="rounded-lg bg-white/5 p-4 font-mono text-sm">
                            <div className="text-zinc-500">Example:</div>
                            <div className="text-zinc-300 mt-2">
                                <span className="text-purple-400">Input:</span> nums = [2,7,11,15], target = 9<br />
                                <span className="text-purple-400">Output:</span> [0,1]
                            </div>
                        </div>
                    </div>

                    {/* Code Editor Area */}
                    <div className="bg-[#1e1e1e] p-6 font-mono text-sm">
                        <div className="text-zinc-500"># Write your solution here</div>
                        <div className="mt-2 text-zinc-300">
                            <span className="text-purple-400">def</span> <span className="text-yellow-300">solution</span>(<span className="text-blue-300">nums</span>, <span className="text-blue-300">target</span>):
                        </div>
                        <div className="ml-4 text-zinc-500">    # Your code...</div>
                    </div>

                    {/* Action Bar */}
                    <div className="flex items-center justify-between border-t border-white/10 bg-white/[0.02] px-6 py-4">
                        <div className="flex gap-3">
                            <button className="rounded-lg bg-white/5 px-4 py-2 text-sm font-medium hover:bg-white/10 transition-colors">
                                Run Code
                            </button>
                            <button className="rounded-lg bg-gradient-to-r from-green-600 to-emerald-600 px-4 py-2 text-sm font-semibold hover:scale-105 transition-transform">
                                Submit
                            </button>
                        </div>

                        <button className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors">
                            Give Up (Reveal Title)
                        </button>
                    </div>
                </div>

                <p className="mt-6 text-center text-sm text-zinc-500">
                    ⚠️ Title, difficulty, and tags only revealed after AC or surrender
                </p>
            </div>
        </section>
    );
}
