/** Suivi des chapitres lus par cours, en localStorage. */

const STORAGE_KEY = "sysbase_course_progress";

type State = Record<string, string[]>;

function load(): State {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as State) : {};
  } catch {
    return {};
  }
}

function save(state: State): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* ignore */
  }
}

/** Slugs des chapitres lus d'un cours. */
export function getReadChapters(course: string): string[] {
  return load()[course] ?? [];
}

/** Marque un chapitre comme lu. */
export function markChapterRead(course: string, chapter: string): void {
  const state = load();
  const set = new Set(state[course] ?? []);
  set.add(chapter);
  state[course] = [...set];
  save(state);
}

/** Progression d'un cours en pourcentage (chapitres lus / total). */
export function getCourseProgress(course: string, total: number): number {
  if (total === 0) return 0;
  return Math.round((getReadChapters(course).length / total) * 100);
}
