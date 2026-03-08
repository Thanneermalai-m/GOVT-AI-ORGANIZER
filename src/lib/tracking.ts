import { getJson, setJson } from "./storage";

const PROGRESS_KEY = "govguide_progress";
const ACTIVITY_KEY = "govguide_activity_28d";

export interface ProgressState {
  goal: number;
  completed: number;
  applied: number;
  approved: number;
  pending: number;
}

export function getProgress(): ProgressState {
  return getJson<ProgressState>(PROGRESS_KEY, {
    goal: 5,
    completed: 0,
    applied: 0,
    approved: 0,
    pending: 0,
  });
}

export function setProgress(next: ProgressState) {
  setJson(PROGRESS_KEY, next);
}

export function getActivityHeatmap(): number[] {
  // 28 days activity counts
  const days = getJson<number[]>(ACTIVITY_KEY, []);
  if (days.length === 28) return days;
  if (days.length > 28) return days.slice(-28);
  return Array.from({ length: 28 }, (_, i) => days[i] ?? 0);
}

export function bumpTodayActivity() {
  const days = getActivityHeatmap();
  const todayIndex = 27;
  days[todayIndex] = (days[todayIndex] ?? 0) + 1;
  setJson(ACTIVITY_KEY, days);
}

