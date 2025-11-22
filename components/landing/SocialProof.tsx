import { Users, Star, GitFork } from 'lucide-react';

export default function SocialProof() {
    return (
        <section className="relative py-32 px-4">
            <div className="container mx-auto max-w-6xl">
                <div className="glass-card p-12">
                    <div className="grid md:grid-cols-3 gap-12 mb-16">
                        <div className="text-center">
                            <div className="mb-3 inline-flex p-3 bg-[var(--color-accent-blue)]/10 rounded-xl">
                                <Users className="h-6 w-6 text-[var(--color-accent-blue)]" />
                            </div>
                            <div className="text-5xl font-bold text-white mb-2 font-['Playfair_Display']">1,200+</div>
                            <div className="text-professional">Active Grinders</div>
                        </div>
                        <div className="text-center">
                            <div className="mb-3 inline-flex p-3 bg-[var(--color-success)]/10 rounded-xl">
                                <Star className="h-6 w-6 text-[var(--color-success)]" />
                            </div>
                            <div className="text-5xl font-bold text-white mb-2 font-['Playfair_Display']">50,000+</div>
                            <div className="text-professional">Problems Solved</div>
                        </div>
                        <div className="text-center">
                            <div className="mb-3 inline-flex p-3 bg-[var(--color-warning)]/10 rounded-xl">
                                <GitFork className="h-6 w-6 text-[var(--color-warning)]" />
                            </div>
                            <div className="text-5xl font-bold text-white mb-2 font-['Playfair_Display']">350+</div>
                            <div className="text-professional">GitHub Stars</div>
                        </div>
                    </div>

                    <div className="border-t border-[var(--color-border-subtle)] pt-12">
                        <div className="max-w-3xl mx-auto text-center">
                            <p className="text-xl text-[var(--color-text-secondary)] leading-relaxed mb-6 italic">
                                "This platform transformed how I approach coding interviews.
                                The blind format forces you to truly understand patterns instead of
                                memorizing solutions."
                            </p>
                            <div className="flex items-center justify-center gap-3">
                                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-[var(--color-accent-blue)] to-purple-600"></div>
                                <div className="text-left">
                                    <div className="font-semibold text-white">Sarah Chen</div>
                                    <div className="text-sm text-[var(--color-text-muted)]">Software Engineer @ Google</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
