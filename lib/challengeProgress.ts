const STORAGE_KEY = "sui_onboarding_completed_v1";
const CELEBRATE_KEY = "sui_onboarding_celebrate_v1";

export const ONBOARDING_CHALLENGE_TOTAL = 4;

export type ChallengeSlug = "tokens" | "capabilities" | "api" | "crud";

export function markChallengeComplete(slug: ChallengeSlug): void {
  if (typeof window === "undefined") return;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    const set = new Set<string>(raw ? (JSON.parse(raw) as string[]) : []);
    set.add(slug);
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify([...set]));
    sessionStorage.setItem(CELEBRATE_KEY, "1");
  } catch {
    /* ignore */
  }
}

export function getCompletedChallengeCount(): number {
  if (typeof window === "undefined") return 0;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    const arr: string[] = raw ? JSON.parse(raw) : [];
    return new Set(arr).size;
  } catch {
    return 0;
  }
}
