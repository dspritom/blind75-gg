'use client';

import { useState, useEffect } from 'react';
import type { Problem } from '@/lib/types';
import { getSolved, addAttempted } from '@/lib/storage';
import { getRandomUnsolved, sanitizeProblem, getProblemFromAPI } from '@/lib/problems';

export function useProblem() {
    const [problem, setProblem] = useState<Problem | null>(null);
    const [loading, setLoading] = useState(false);

    const fetchRandomProblem = async () => {
        setLoading(true);

        try {
            // Get solved IDs from localStorage
            const solvedIds = getSolved();

            // Get random unsolved ID
            const randomId = getRandomUnsolved(solvedIds);

            if (!randomId) {
                alert('🎉 Congratulations! You\'ve solved all Blind 75 problems!');
                setLoading(false);
                return null;
            }

            // Fetch problem data from API
            const fullProblem = await getProblemFromAPI(randomId);

            if (!fullProblem) {
                throw new Error('Problem not found');
            }

            // Sanitize (hide metadata)
            const sanitized = sanitizeProblem(fullProblem);

            // Mark as attempted
            addAttempted(randomId);

            setProblem(sanitized);
            setLoading(false);

            return sanitized;
        } catch (error) {
            console.error('Error fetching problem:', error);
            alert('Failed to fetch problem. Please try again.');
            setLoading(false);
            return null;
        }
    };

    return {
        problem,
        loading,
        fetchRandomProblem,
    };
}
