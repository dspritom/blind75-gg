import type { LocalStorageState } from './types';

const STORAGE_KEYS = {
    SOLVED: 'blind75_solved',
    ATTEMPTED: 'blind75_attempted',
    CURRENT_STREAK: 'blind75_current_streak',
    BEST_STREAK: 'blind75_best_streak',
    LAST_SOLVED_DATE: 'blind75_last_solved_date',
    CURRENT_CODE: 'blind75_current_code',
} as const;

export function getSolved(): number[] {
    const data = localStorage.getItem(STORAGE_KEYS.SOLVED);
    return data ? JSON.parse(data) : [];
}

export function setSolved(ids: number[]): void {
    localStorage.setItem(STORAGE_KEYS.SOLVED, JSON.stringify(ids));
}

export function addSolved(id: number): void {
    const solved = getSolved();
    if (!solved.includes(id)) {
        setSolved([...solved, id]);
    }
}

export function getAttempted(): number[] {
    const data = localStorage.getItem(STORAGE_KEYS.ATTEMPTED);
    return data ? JSON.parse(data) : [];
}

export function setAttempted(ids: number[]): void {
    localStorage.setItem(STORAGE_KEYS.ATTEMPTED, JSON.stringify(ids));
}

export function addAttempted(id: number): void {
    const attempted = getAttempted();
    if (!attempted.includes(id)) {
        setAttempted([...attempted, id]);
    }
}

export function getCurrentStreak(): number {
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_STREAK);
    return data ? parseInt(data, 10) : 0;
}

export function setCurrentStreak(streak: number): void {
    localStorage.setItem(STORAGE_KEYS.CURRENT_STREAK, streak.toString());
}

export function getBestStreak(): number {
    const data = localStorage.getItem(STORAGE_KEYS.BEST_STREAK);
    return data ? parseInt(data, 10) : 0;
}

export function setBestStreak(streak: number): void {
    localStorage.setItem(STORAGE_KEYS.BEST_STREAK, streak.toString());
}

export function getLastSolvedDate(): string | null {
    return localStorage.getItem(STORAGE_KEYS.LAST_SOLVED_DATE);
}

export function setLastSolvedDate(date: string): void {
    localStorage.setItem(STORAGE_KEYS.LAST_SOLVED_DATE, date);
}

export function saveCurrentCode(problemId: number, language: string, code: string): void {
    const data = {
        problemId,
        language,
        code,
        timestamp: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEYS.CURRENT_CODE, JSON.stringify(data));
}

export function getCurrentCode(): LocalStorageState['currentCode'] | null {
    const data = localStorage.getItem(STORAGE_KEYS.CURRENT_CODE);
    return data ? JSON.parse(data) : null;
}

export function clearCurrentCode(): void {
    localStorage.removeItem(STORAGE_KEYS.CURRENT_CODE);
}

export function updateStreak(): void {
    const lastSolvedDate = getLastSolvedDate();
    const today = new Date().toDateString();

    if (!lastSolvedDate) {
        // First solve ever
        setCurrentStreak(1);
        setBestStreak(1);
        setLastSolvedDate(today);
        return;
    }

    const lastDate = new Date(lastSolvedDate);
    const todayDate = new Date(today);
    const daysDiff = Math.floor(
        (todayDate.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24)
    );

    if (daysDiff === 0) {
        // Already solved today, no change
        return;
    } else if (daysDiff === 1) {
        // Consecutive day - increment streak
        const newStreak = getCurrentStreak() + 1;
        setCurrentStreak(newStreak);

        const bestStreak = getBestStreak();
        if (newStreak > bestStreak) {
            setBestStreak(newStreak);
        }
    } else {
        // Streak broken - reset to 1
        setCurrentStreak(1);
    }

    setLastSolvedDate(today);
}
