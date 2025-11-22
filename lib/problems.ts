import type { Problem } from './types';

// Blind 75 problem IDs (curated list)
export const BLIND_75_IDS = [
    1, 15, 20, 21, 33, 39, 48, 53, 55, 70,
    73, 76, 100, 104, 121, 125, 133, 139, 141, 152,
    153, 190, 191, 198, 200, 206, 207, 208, 211, 213,
    217, 226, 230, 235, 238, 242, 252, 268, 271, 297,
    300, 322, 338, 371, 424, 435,
];

/**
 * Fetch problem by ID from LeetCode API (via our Next.js proxy)
 */
export async function getProblemFromAPI(id: number): Promise<Problem | null> {
    try {
        const response = await fetch(`/api/problem/${id}`);
        if (!response.ok) return null;

        const data = await response.json();

        // Transform API response to our Problem type
        return {
            id: data.questionId,
            statement: data.content || '',
            examples: extractExamplesFromContent(data.content || ''),
            constraints: extractConstraintsFromContent(data.content || ''),
            testCases: data.exampleTestcases || '',
            codeTemplates: transformCodeSnippets(data.codeSnippets || []),
            // Metadata (to be hidden until reveal)
            title: data.title,
            difficulty: data.difficulty,
            tags: data.topicTags?.map((t: any) => t.name) || [],
            companies: [], // API doesn't provide company tags
        };
    } catch (error) {
        console.error('Error fetching problem:', error);
        return null;
    }
}

/**
 * Get random unsolved problem ID
 */
export function getRandomUnsolved(solvedIds: number[]): number | null {
    const unsolved = BLIND_75_IDS.filter(id => !solvedIds.includes(id));

    if (unsolved.length === 0) return null;

    return unsolved[Math.floor(Math.random() * unsolved.length)];
}

/**
 * Sanitize problem to hide metadata
 */
export function sanitizeProblem(problem: Problem): Problem {
    const { title, difficulty, tags, companies, ...sanitized } = problem;
    return sanitized;
}

/**
 * Get full problem with metadata (for reveal)
 */
export async function getFullProblem(id: number): Promise<Problem | null> {
    return await getProblemFromAPI(id);
}

/**
 * Transform LeetCode code snippets to our format
 */
function transformCodeSnippets(snippets: any[]): Record<string, string> {
    const templates: Record<string, string> = {};

    snippets.forEach((snippet: any) => {
        const lang = snippet.langSlug || snippet.lang;
        templates[lang] = snippet.code;
    });

    return templates;
}

/**
 * Extract examples from HTML content (basic parser)
 */
function extractExamplesFromContent(content: string): Array<{ input: string, output: string, explanation?: string }> {
    // Simple example - in production, you'd parse the HTML properly
    // For now, return a placeholder
    return [
        {
            input: 'See problem description',
            output: 'See problem description',
        }
    ];
}

/**
 * Extract constraints from HTML content
 */
function extractConstraintsFromContent(content: string): string[] {
    // Simple example - in production, you'd parse the HTML properly
    return ['See problem description for constraints'];
}

/**
 * Calculate streak from submission dates
 */
export function calculateStreak(dates: string[]): number {
    if (dates.length === 0) return 0;

    const sortedDates = dates
        .map(d => new Date(d))
        .sort((a, b) => b.getTime() - a.getTime());

    let streak = 1;
    let currentDate = sortedDates[0];

    for (let i = 1; i < sortedDates.length; i++) {
        const dayDiff = Math.floor(
            (currentDate.getTime() - sortedDates[i].getTime()) / (1000 * 60 * 60 * 24)
        );

        if (dayDiff === 1) {
            streak++;
            currentDate = sortedDates[i];
        } else if (dayDiff > 1) {
            break;
        }
    }

    return streak;
}
