// Problem data structure
export interface Problem {
    id: number;
    statement: string;
    examples: Example[];
    constraints: string[];
    testCases: string;
    codeTemplates: Record<string, string>;
    // Hidden until AC or surrender:
    title?: string;
    difficulty?: 'Easy' | 'Medium' | 'Hard';
    tags?: string[];
    companies?: string[];
}

export interface Example {
    input: string;
    output: string;
    explanation?: string;
}

// Submission result
export interface SubmissionResult {
    status: 'AC' | 'WA' | 'TLE' | 'RTE' | 'CE';
    runtime?: string;
    memory?: string;
    error?: string;
    failedTestCase?: string;
    revealed?: RevealedData;
}

export interface RevealedData {
    title: string;
    difficulty: 'Easy' | 'Medium' | 'Hard';
    tags: string[];
    companies: string[];
}

// Run code result
export interface RunResult {
    success: boolean;
    results: TestResult[];
    stdout?: string;
    stderr?: string;
}

export interface TestResult {
    input: string;
    expectedOutput: string;
    actualOutput: string;
    passed: boolean;
}

// LocalStorage state
export interface LocalStorageState {
    solved: number[];
    attempted: number[];
    currentStreak: number;
    bestStreak: number;
    lastSolvedDate: string;
    currentCode?: {
        problemId: number;
        language: string;
        code: string;
        timestamp: string;
    };
}

export type Language = 'python' | 'javascript' | 'typescript' | 'java' | 'cpp' | 'go';
