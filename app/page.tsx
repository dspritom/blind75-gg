'use client';

import Hero from '@/components/landing/Hero';
import Link from 'next/link';
import ValueProps from '@/components/landing/ValueProps';
import LivePreview from '@/components/landing/LivePreview';
import SocialProof from '@/components/landing/SocialProof';
import { SignedIn, SignedOut, UserButton } from '@clerk/nextjs';

export default function LandingPage() {
    return (
        <main className="relative min-h-screen overflow-hidden bg-[var(--color-bg-primary)]">
            {/* Subtle Background Pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:64px_64px] opacity-30"></div>

            {/* Header */}
            <header className="fixed top-0 z-50 w-full border-b border-[var(--color-border-subtle)] bg-[var(--color-bg-primary)]/80 backdrop-blur-xl">
                <div className="container mx-auto flex h-20 items-center justify-between px-6">
                    <Link href="/" className="text-2xl font-bold font-['Playfair_Display'] text-white tracking-tight">
                        Blind75.gg
                    </Link>
                    <div className="flex items-center gap-4">
                        {/* When signed out */}
                        <SignedOut>
                            <Link
                                href="https://github.com/yourusername/blind75-gg"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-zinc-400 hover:text-white transition-colors"
                            >
                                GitHub
                            </Link>
                            <Link href="/sign-in">
                                <button className="btn-secondary">
                                    Sign In
                                </button>
                            </Link>
                        </SignedOut>

                        {/* When signed in */}
                        <SignedIn>
                            <Link href="/randomizer" className="text-sm text-zinc-300 hover:text-white transition-colors font-medium">
                                Randomizer
                            </Link>
                            <UserButton
                                afterSignOutUrl="/"
                                appearance={{
                                    elements: {
                                        avatarBox: 'w-10 h-10',
                                    },
                                }}
                            />
                        </SignedIn>
                    </div>
                </div>
            </header>

            <Hero />
            <ValueProps />
            <LivePreview />
            <SocialProof />

            {/* Footer */}
            <footer className="border-t border-white/10 py-8 text-center text-sm text-zinc-500">
                <p>Built with ❤️ for engineers who refuse to cheat themselves</p>
            </footer>
        </main>
    );
}
