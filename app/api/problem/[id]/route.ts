import { NextRequest, NextResponse } from 'next/server';

const LEETCODE_API = 'https://leetcode-api-pied.vercel.app';

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        const response = await fetch(`${LEETCODE_API}/problem/${id}`, {
            cache: 'no-store', // Don't cache during development
        });

        if (!response.ok) {
            return NextResponse.json(
                { error: 'Problem not found' },
                { status: 404 }
            );
        }

        const data = await response.json();

        return NextResponse.json(data);
    } catch (error) {
        console.error('Error fetching from LeetCode API:', error);
        return NextResponse.json(
            { error: 'Failed to fetch problem' },
            { status: 500 }
        );
    }
}
