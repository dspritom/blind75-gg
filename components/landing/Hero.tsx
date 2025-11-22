import Link from 'next/link';

export default function Hero() {
    return (
        <section className="relative flex min-h-screen items-center justify-center px-4 pt-20">
            <div className="container mx-auto max-w-5xl text-center animate-fade-in">
                <div className="mb-8 inline-block">
                    <span className="px-4 py-2 rounded-full bg-[var(--color-bg-elevated)] border border-[var(--color-border-subtle)] text-sm text-[var(--color-text-secondary)] font-medium">
                        Master the Blind 75
                    </span>
                </div>

                <h1 className="heading-elegant text-7xl md:text-8xl mb-8 text-gradient animate-slide-up">
                    Code Without
                    <br />
                    The Crutches
                </h1>

                <p className="text-professional text-xl md:text-2xl mb-12 max-w-3xl mx-auto leading-relaxed">
                    Build <strong className="text-white font-semibold">real problem-solving skills</strong> by tackling LeetCode's Blind 75
                    without seeing titles or difficulty levels. No shortcuts, just growth.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                    <Link href="/randomizer">
                        <button className="btn-primary">
                            Start Grinding Now
                        </button>
                    </Link>
                    <a
                        href="https://github.com/yourusername/blind75-gg"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary"
                    >
                        View on GitHub
                    </a>
                </div>
            </div>
        </section>
    );
}
