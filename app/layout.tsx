import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ClerkProvider } from '@clerk/nextjs';
import './globals.css';

const inter = Inter({
    subsets: ['latin'],
});

export const metadata: Metadata = {
    title: 'Blind75.gg - Stop Cheating Yourself',
    description: 'The only LeetCode randomizer that hides problem titles, difficulty, and tags until you solve them. Train pattern recognition, not memorization.',
    keywords: 'leetcode, blind 75, coding interview, algorithms, data structures, interview prep',
    authors: [{ name: "Blind75.gg" }],
    openGraph: {
        title: 'Blind75.gg - Stop Cheating Yourself',
        description: 'Train pattern recognition with hidden problem metadata',
        type: 'website',
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <ClerkProvider>
            <html lang="en" className="dark" suppressHydrationWarning>
                <body className={inter.className}>{children}</body>
            </html>
        </ClerkProvider>
    );
}
