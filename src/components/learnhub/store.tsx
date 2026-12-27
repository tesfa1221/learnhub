import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';
import {
  initialCourses, initialUsers, initialInteractions, initialEnrolled, initialCompleted,
  type Course, type Role, type User, type Interaction,
} from '@/lib/learnhub-data';
import {
  getCurrentUser, loginUser, logoutUser, register as authRegister,
  updateStoredUser, deleteStoredUser, getStoredUsers, type StoredUser,
} from '@/lib/auth';
import { canCertify, gradeQuiz, validateWeights } from '@/lib/recommendations';
import { API_ENABLED } from '@/lib/api-mode';
import {
  learnhubApi, getToken, setToken, clearToken,
  type ApiCourse, type ApiUser, type CertificateSummary, type QuizReview,
} from '@/lib/learnhub-api';
import { toast } from 'sonner';

// ─── Per-user persisted data (client-only mode) ───────────────────────────────
type UserData = {
  enrolled: string[];
  completed: string[];
  favorites: string[];
  notes: Record<string, string>;
  scores: Record<string, number>;
  ratings: Record<string, number>;
};

const EMPTY_USER_DATA: UserData = { enrolled: [], completed: [], favorites: [], notes: {}, scores: {}, ratings: {} };

function dataKey(userId: string) {
  return `lh_data_${userId}`;
}

function loadUserData(userId: string): UserData {
  // Seed default data for the demo student account
  const defaults: UserData = userId === 'student'
    ? {
        enrolled:  initialEnrolled['student']  ?? [],
        completed: initialCompleted['student'] ?? [],
        favorites: ['figma'],
        notes:     {},
        scores:    {},
        ratings:   {},
      }
    : { ...EMPTY_USER_DATA };

  try {
    const raw = localStorage.getItem(dataKey(userId));
    if (raw) return JSON.parse(raw) as UserData;
  } catch { /* ignore */ }
  return defaults;
}

function saveUserData(userId: string, data: UserData) {
  localStorage.setItem(dataKey(userId), JSON.stringify(data));
}

// ─── Convert StoredUser → User (learnhub-data shape) ──────────────────────────
function storedToUser(su: StoredUser): User {
  return { id: su.id, name: su.name, email: su.email, role: su.role, active: su.active, interests: su.interests };
}

function apiUserToUser(u: ApiUser): User {
  return { id: u.id, name: u.name, email: u.email, role: u.role as Role, active: u.active, interests: u.interests };
}

function apiCourseToCourse(c: ApiCourse): Course {
  return {
    id: c.id,
    title: c.title,
    description: c.description,
    category: c.category,
    tags: c.tags ?? [],
    difficulty: c.difficulty,
    instructor: c.instructor,
    instructorId: c.instructorId,
    image: c.image,
    rating: c.rating,
    students: c.students,
    duration: c.duration,
    status: c.status,
    rejection: c.rejection,
    lessons: c.lessons ?? [],
    questions: c.questions ?? [],
    passing: c.passing,
  };
}

// ─── Build full users list (seed + registered) — client-only mode ──────────────
function buildUsers(): User[] {
  const stored = getStoredUsers();
  const map = new Map<string, User>(initialUsers.map(u => [u.id, u]));
  stored.forEach(su => map.set(su.id, storedToUser(su)));
  return Array.from(map.values());
}

// ─── Interactions stored globally — client-only mode ─────────────────────────
const INTERACTIONS_KEY = 'lh_interactions';

function loadInteractions(): Interaction[] {
  try {
    const raw = localStorage.getItem(INTERACTIONS_KEY);
    if (raw) return JSON.parse(raw) as Interaction[];
  } catch { /* ignore */ }
  return [...initialInteractions];
}

function saveInteractions(interactions: Interaction[]) {
  localStorage.setItem(INTERACTIONS_KEY, JSON.stringify(interactions));
}

// ─── Courses stored globally — client-only mode ───────────────────────────────
const COURSES_KEY = 'lh_courses';
const COURSES_SCHEMA_KEY = 'lh_courses_schema';
const COURSES_SCHEMA_VERSION = 2;

function loadCourses(): Course[] {
  try {
    const schemaOk = localStorage.getItem(COURSES_SCHEMA_KEY) === String(COURSES_SCHEMA_VERSION);
    const raw = localStorage.getItem(COURSES_KEY);
    if (raw && schemaOk) {
      const parsed = JSON.parse(raw) as Course[];
      const stale =
        !Array.isArray(parsed) ||
        parsed.length === 0 ||
        parsed.some(c => !c.image || !c.image.startsWith('http')) ||
        parsed.some(c => c.lessons.some(l => l.image === undefined));
      if (!stale) return parsed;
    }
    localStorage.removeItem(COURSES_KEY);
  } catch { /* ignore */ }
  try { localStorage.setItem(COURSES_SCHEMA_KEY, String(COURSES_SCHEMA_VERSION)); } catch { /* ignore */ }
  return [...initialCourses];
}

function saveCourses(courses: Course[]) {
  localStorage.setItem(COURSES_KEY, JSON.stringify(courses));
  try { localStorage.setItem(COURSES_SCHEMA_KEY, String(COURSES_SCHEMA_VERSION)); } catch { /* ignore */ }
}

// ─── Main store hook ───────────────────────────────────────────────────────────
function useAppState() {
  const [ready, setReady] = useState(false);
  const [user, setUserState] = useState<User | null>(null);
  const [courses, setCoursesState] = useState<Course[]>(API_ENABLED ? [] : initialCourses);
  const [users, setUsersState] = useState<User[]>(API_ENABLED ? [] : initialUsers);
  const [interactions, setInteractionsState] = useState<Interaction[]>(API_ENABLED ? [] : initialInteractions);
  const [userData, setUserDataState] = useState<UserData>(EMPTY_USER_DATA);
  const [certificates, setCertificates] = useState<CertificateSummary[]>([]);
  const [quizReview, setQuizReview] = useState<Record<string, QuizReview>>({});
  const [weights, setWeights] = useState({ cf: 0.6, cbf: 0.4 });
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('lh_dark') === '1'; } catch { return false; }
  });

  const myEnrolled  = userData.enrolled;
  const myCompleted = userData.completed;
  const favorites   = userData.favorites;
  const notes       = userData.notes;
  const scores      = userData.scores;
  const ratings     = userData.ratings;

  // Persist dark mode
  useEffect(() => {
    try { localStorage.setItem('lh_dark', dark ? '1' : '0'); } catch { /* ignore */ }
  }, [dark]);

  // ─── API-mode helpers ────────────────────────────────────────────────────────
  async function apiCoursesForRole(role?: string): Promise<Course[]> {
    if (role === 'administrator') {
      const res = await learnhubApi.listCourses({ all: 1, page_size: 1000 });
      return res.items.map(apiCourseToCourse);
    }
    if (role === 'instructor') {
      const [approved, mine] = await Promise.all([
        learnhubApi.listCourses({ page_size: 1000 }),
        learnhubApi.listCourses({ mine: 1, page_size: 1000 }),
      ]);
      const map = new Map(approved.items.map(c => [c.id, apiCourseToCourse(c)]));
      mine.items.forEach(c => map.set(c.id, apiCourseToCourse(c)));
      return Array.from(map.values());
    }
    const res = await learnhubApi.listCourses({ page_size: 1000 });
    return res.items.map(apiCourseToCourse);
  }

  async function refreshInteractions(): Promise<void> {
    if (!API_ENABLED || !getToken()) return;
    try {
      const res = await learnhubApi.interactions();
      setInteractionsState(res.interactions);
    } catch { /* keep the hydrated snapshot */ }
  }

  async function hydrateUser(u: User): Promise<void> {
    setUserState(u);
    if (u.role === 'student' && u.active) {
      const summary = await learnhubApi.listEnrollments();
      const completed: string[] = [];
      await Promise.all(summary.enrolled.map(async courseId => {
        try {
          const p = await learnhubApi.progress(courseId);
          p.lessons.forEach(l => { if (l.completed) completed.push(l.lessonId); });
        } catch { /* course may have been removed */ }
      }));
      const fav = await learnhubApi.listFavorites().catch(() => ({ favorites: [] as string[] }));
      setUserDataState({
        enrolled: summary.enrolled,
        completed,
        favorites: fav.favorites,
        notes: {},
        scores: summary.scores,
        ratings: summary.ratings,
      });
      setCertificates(summary.certificates);
    } else {
      setUserDataState(EMPTY_USER_DATA);
      setCertificates([]);
    }
    setUsersState(u.role === 'administrator' || u.role === 'instructor'
      ? (await learnhubApi.listUsers().catch(() => ({ users: [] as ApiUser[] }))).users.map(apiUserToUser)
      : []);
    if (u.role === 'administrator') {
      const w = await learnhubApi.weights().catch(() => ({ cf: 0.6, cbf: 0.4 }));
      setWeights({ cf: w.cf, cbf: w.cbf });
    }
    setCoursesState(await apiCoursesForRole(u.role));
    await refreshInteractions();
  }

  // Boot: restore session, load data
  useEffect(() => {
    let cancelled = false;
    async function bootApi(): Promise<void> {
      try {
        setCoursesState(await apiCoursesForRole());
        const token = getToken();
        if (token) {
          const { user: u } = await learnhubApi.me();
          if (!cancelled) await hydrateUser(apiUserToUser(u));
        }
      } catch (error) {
        toast.error(error instanceof Error ? error.message : 'Could not reach the LearnHub API.');
      } finally {
        if (!cancelled) setReady(true);
      }
    }
    function bootLocal(): void {
      const stored = getCurrentUser();
      setCoursesState(loadCourses());
      setInteractionsState(loadInteractions());
      setUsersState(buildUsers());
      if (stored) {
        const u = storedToUser(stored);
        setUserState(u);
        setUserDataState(loadUserData(u.id));
      }
      setReady(true);
    }
    if (API_ENABLED) void bootApi();
    else bootLocal();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist userData whenever it changes (client-only mode, after ready)
  useEffect(() => {
    if (!API_ENABLED && ready && user) {
      saveUserData(user.id, userData);
    }
  }, [userData, user, ready]);

  function setNotes(fn: (prev: Record<string, string>) => Record<string, string>) {
    const next = fn(notes);
    setUserDataState(prev => ({ ...prev, notes: next }));
    if (API_ENABLED && user) {
      const changedKey = Object.keys({ ...notes, ...next }).find(key => (next[key] ?? '') !== (notes[key] ?? ''));
      if (changedKey) {
        const lessonId = changedKey.split(':').slice(1).join(':');
        void learnhubApi.saveNote(lessonId, next[changedKey] ?? '').catch(() => toast.error('Notes could not be saved.'));
      }
    }
  }

  async function loadNotes(courseId: string): Promise<void> {
    if (!API_ENABLED || !user) return;
    const course = courses.find(c => c.id === courseId);
    if (!course) return;
    const entries = await Promise.all(course.lessons.map(async lesson => {
      try {
        const res = await learnhubApi.getNote(lesson.id);
        return [`${user.id}:${lesson.id}`, res.note] as const;
      } catch {
        return [`${user.id}:${lesson.id}`, ''] as const;
      }
    }));
    setUserDataState(prev => ({
      ...prev,
      notes: Object.fromEntries(entries.filter(([, value]) => value.length > 0)),
    }));
  }

  function setUser(u: User | null | ((prev: User | null) => User | null)) {
    setUserState(u);
  }

  function setUsers(fn: (prev: User[]) => User[]) {
    if (!API_ENABLED) {
      setUsersState(fn);
      return;
    }
    const next = fn(users);
    setUsersState(next);
    const toggled = next.filter(u => users.find(prev => prev.id === u.id)?.active !== u.active);
    toggled.forEach(target => {
      void learnhubApi.setUserStatus(target.id, target.active).catch(error => {
        toast.error(error instanceof Error ? error.message : 'Could not update the user.');
        setUsersState(prev => prev.map(u => (u.id === target.id ? { ...u, active: !target.active } : u)));
      });
    });
  }

  function student() {
    if (!user || !user.active || user.role !== 'student') {
      throw new Error('An active student account is required.');
    }
    return user;
  }

  function record(courseId: string, weight: number) {
    if (API_ENABLED) return; // the backend records interactions itself
    if (user) {
      setInteractionsState(v => {
        const next = [...v, { userId: user.id, courseId, weight }];
        saveInteractions(next);
        return next;
      });
    }
  }

  async function enroll(id: string): Promise<void> {
    const u = student();
    if (myEnrolled.includes(id)) return;
    const c = courses.find(x => x.id === id);
    if (c?.status !== 'approved') throw new Error('This course is not available.');
    if (API_ENABLED) {
      await learnhubApi.enroll(id);
      await refreshInteractions();
    }
    setUserDataState(prev => {
      const next = { ...prev, enrolled: [...prev.enrolled, id] };
      if (!API_ENABLED) saveUserData(u.id, next);
      return next;
    });
    if (!API_ENABLED) record(id, 5);
    toast.success("You're enrolled. Your next chapter starts here!");
  }

  async function complete(courseId: string, lessonId: string): Promise<void> {
    const u = student();
    if (!myEnrolled.includes(courseId)) throw new Error('Enroll before studying.');
    if (!courses.find(c => c.id === courseId)?.lessons.some(l => l.id === lessonId)) return;
    if (myCompleted.includes(lessonId)) return;
    let certificate: string | null = null;
    if (API_ENABLED) {
      const res = await learnhubApi.completeLesson(lessonId);
      certificate = res.certificate;
      await refreshInteractions();
    } else {
      record(courseId, 3);
    }
    setUserDataState(prev => {
      const next = { ...prev, completed: [...prev.completed, lessonId] };
      if (!API_ENABLED) saveUserData(u.id, next);
      return next;
    });
    if (certificate) {
      setCertificates(prev => prev.some(c => c.code === certificate) || prev.some(c => c.courseId === courseId)
        ? prev
        : [...prev, { code: certificate!, courseId, score: scores[`${u.id}:${courseId}`] ?? 0, issuedAt: new Date().toISOString() }]);
    }
    toast.success('Lesson complete. Keep up the momentum!');
  }

  async function favorite(id: string): Promise<void> {
    const u = student();
    if (API_ENABLED) {
      const res = await learnhubApi.toggleFavorite(id);
      setUserDataState(prev => ({ ...prev, favorites: res.favorites }));
      await refreshInteractions();
    } else {
      record(id, 2);
      setUserDataState(prev => {
        const next = {
          ...prev,
          favorites: prev.favorites.includes(id)
            ? prev.favorites.filter(x => x !== id)
            : [...prev.favorites, id],
        };
        saveUserData(u.id, next);
        return next;
      });
    }
  }

  async function rate(id: string, rating: number): Promise<void> {
    const u = student();
    if (!myEnrolled.includes(id) || rating < 1 || rating > 5) {
      throw new Error('Enroll first; ratings must be 1–5.');
    }
    if (API_ENABLED) {
      const res = await learnhubApi.rateCourse(id, rating);
      setUserDataState(prev => ({ ...prev, ratings: { ...prev.ratings, [`${u.id}:${id}`]: rating } }));
      setCoursesState(prev => prev.map(c => (c.id === id ? { ...c, rating: res.rating } : c)));
      await refreshInteractions();
    } else {
      setUserDataState(prev => {
        const next = { ...prev, ratings: { ...prev.ratings, [`${u.id}:${id}`]: rating } };
        saveUserData(u.id, next);
        return next;
      });
      record(id, rating);
    }
    toast.success('Your rating has been saved.');
  }

  async function quiz(id: string, answers: number[]): Promise<number> {
    const u = student();
    if (!myEnrolled.includes(id)) throw new Error('Enroll before taking this quiz.');
    const c = courses.find(x => x.id === id);
    if (!c) return 0;
    let score: number;
    if (API_ENABLED) {
      const res = await learnhubApi.submitQuiz(id, answers);
      score = res.score;
      setQuizReview(prev => ({ ...prev, [id]: { correct: res.correct, correctness: res.correctness } }));
      if (res.certificate) {
        setCertificates(prev => prev.some(x => x.code === res.certificate)
          ? prev
          : [...prev, { code: res.certificate!, courseId: id, score, issuedAt: new Date().toISOString() }]);
      }
    } else {
      score = gradeQuiz(c.questions.map(q => q.correct), answers);
      setQuizReview(prev => ({
        ...prev,
        [id]: {
          correct: c.questions.map(q => q.correct),
          correctness: c.questions.map((q, i) => answers[i] === q.correct),
        },
      }));
    }
    setUserDataState(prev => {
      const next = { ...prev, scores: { ...prev.scores, [`${u.id}:${id}`]: score } };
      if (!API_ENABLED) saveUserData(u.id, next);
      return next;
    });
    return score;
  }

  function certified(c: Course) {
    return canCertify(
      c.lessons.map(l => l.id),
      myCompleted,
      scores[`${user?.id}:${c.id}`] ?? -1,
      c.passing,
    );
  }

  async function saveCourse(course: Course): Promise<void> {
    if (user?.role !== 'instructor') throw new Error('Only instructors can edit courses.');
    if (course.instructorId !== user.id) throw new Error('Only the course owner can edit it.');
    if (course.questions.length < 1) throw new Error('Add at least one quiz question.');
    let saved: Course;
    if (API_ENABLED) {
      const existed = courses.some(c => c.id === course.id);
      const res = existed ? await learnhubApi.updateCourse(course.id, course) : await learnhubApi.createCourse(course);
      saved = apiCourseToCourse({ ...course, ...res.course });
      setCoursesState(v => (existed ? v.map(c => (c.id === saved.id ? saved : c)) : [...v, saved]));
    } else {
      saved = course;
      setCoursesState(v => {
        const next = v.some(c => c.id === course.id)
          ? v.map(c => (c.id === course.id ? course : c))
          : [...v, course];
        saveCourses(next);
        return next;
      });
    }
    toast.success('Course saved.');
  }

  async function removeCourse(id: string): Promise<void> {
    const course = courses.find(c => c.id === id);
    if (user?.role !== 'instructor') throw new Error('Not permitted.');
    if (course?.instructorId !== user.id) throw new Error('Only the course owner can delete it.');
    if (API_ENABLED) await learnhubApi.deleteCourse(id);
    setCoursesState(v => {
      const next = v.filter(c => c.id !== id);
      if (!API_ENABLED) saveCourses(next);
      return next;
    });
    toast.success('Course deleted.');
  }

  async function approve(id: string, approvedFlag: boolean, reason: string): Promise<void> {
    if (user?.role !== 'administrator') throw new Error('Administrator access required.');
    if (!approvedFlag && !reason.trim()) throw new Error('A rejection reason is required.');
    if (API_ENABLED) {
      const res = approvedFlag ? await learnhubApi.approveCourse(id) : await learnhubApi.rejectCourse(id, reason);
      const saved = apiCourseToCourse(res.course);
      setCoursesState(v => v.map(c => (c.id === id ? saved : c)));
    } else {
      setCoursesState(v => {
        const next = v.map(c =>
          c.id === id
            ? { ...c, status: approvedFlag ? 'approved' as const : 'rejected' as const, rejection: approvedFlag ? '' : reason }
            : c,
        );
        saveCourses(next);
        return next;
      });
    }
    toast.success(approvedFlag ? 'Course approved.' : 'Course rejected with feedback.');
  }

  async function configure(cf: number): Promise<void> {
    if (user?.role !== 'administrator') throw new Error('Administrator access required.');
    if (!validateWeights(cf, 1 - cf)) throw new Error('Invalid configuration.');
    if (API_ENABLED) {
      const res = await learnhubApi.updateWeights(cf);
      setWeights({ cf: res.cf, cbf: res.cbf });
    } else {
      setWeights({ cf, cbf: 1 - cf });
    }
    toast.success('Recommendation weights saved.');
  }

  async function updateInterests(interests: string[]): Promise<void> {
    const u = student();
    if (API_ENABLED) {
      await learnhubApi.updateInterests(interests);
    } else {
      updateStoredUser({ id: u.id, interests });
    }
    setUserState(prev => (prev ? { ...prev, interests } : prev));
    setUsersState(v => v.map(x => (x.id === u.id ? { ...x, interests } : x)));
    toast.success('Learning interests updated.');
  }

  // ─── Auth actions ────────────────────────────────────────────────────────────
  const login = useCallback(async (email: string, password: string): Promise<void> => {
    if (API_ENABLED) {
      const res = await learnhubApi.login(email.trim(), password);
      setToken(res.token);
      await hydrateUser(apiUserToUser(res.user));
      return;
    }
    const stored = loginUser(email, password);
    const u = storedToUser(stored);
    setUserDataState(loadUserData(u.id));
    setUsersState(buildUsers());
    setUserState(u);
  }, []);

  const logout = useCallback((): void => {
    if (API_ENABLED) clearToken();
    else logoutUser();
    setUserState(null);
    setUserDataState(EMPTY_USER_DATA);
    setCertificates([]);
    setQuizReview({});
  }, []);

  const registerUser = useCallback(async (
    name: string,
    email: string,
    password: string,
    role: Role,
    interests: string[],
  ): Promise<void> => {
    if (API_ENABLED) {
      const res = await learnhubApi.register({ name: name.trim(), email: email.trim(), password, role, interests });
      setToken(res.token);
      await hydrateUser(apiUserToUser(res.user));
      return;
    }
    const stored = authRegister(name, email, password, role, interests);
    const u = storedToUser(stored);
    setUserDataState(loadUserData(u.id));
    setUsersState(buildUsers());
    setUserState(u);
  }, []);

  const deleteAccount = useCallback((): void => {
    if (!user) return;
    if (API_ENABLED) {
      void learnhubApi.deleteAccount().catch(() => toast.error('The account could not be deleted.'));
      clearToken();
    } else {
      deleteStoredUser(user.id);
    }
    setUserState(null);
    setUserDataState(EMPTY_USER_DATA);
    setCertificates([]);
  }, [user]);

  const updateProfile = useCallback((name: string, email: string): void => {
    if (!user) return;
    if (API_ENABLED) {
      void learnhubApi.updateProfile(name, email)
        .then(res => {
          const u = apiUserToUser(res.user);
          setUserState(u);
          setUsersState(v => v.map(x => (x.id === u.id ? { ...x, ...u } : x)));
          toast.success('Profile updated.');
        })
        .catch(error => toast.error(error instanceof Error ? error.message : 'Profile update failed.'));
      return;
    }
    const updated = updateStoredUser({ id: user.id, name, email });
    const u = storedToUser(updated);
    setUserState(u);
    setUsersState(v => v.map(x => (x.id === u.id ? u : x)));
    toast.success('Profile updated.');
  }, [user]);

  const changePassword = useCallback(async (currentPassword: string, newPassword: string): Promise<void> => {
    if (!user) return;
    if (API_ENABLED) {
      await learnhubApi.changePassword(currentPassword, newPassword);
      return;
    }
    if (newPassword.length < 8) throw new Error('Password must be at least 8 characters.');
  }, [user]);

  const verifyCertificate = useCallback(async (code: string): Promise<{
    valid: boolean; userName?: string; courseTitle?: string; score?: number;
  }> => {
    const trimmed = code.trim().toUpperCase();
    if (API_ENABLED) {
      try {
        const res = await learnhubApi.verifyCertificate(trimmed);
        return { valid: res.valid, userName: res.userName, courseTitle: res.courseTitle, score: res.score };
      } catch {
        return { valid: false };
      }
    }
    const found = courses.find(c =>
      `LH-${user?.id}-${c.id}`.toUpperCase() === trimmed && certified(c),
    );
    return found
      ? { valid: true, ...(user?.name ? { userName: user.name } : {}), courseTitle: found.title, score: scores[`${user?.id}:${found.id}`] ?? 0 }
      : { valid: false };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courses, user, myCompleted, scores]);

  return {
    ready, user, setUser, users, setUsers, courses, interactions,
    myEnrolled, myCompleted, favorites, notes, setNotes, scores, ratings,
    certificates, quizReview,
    weights, dark, setDark,
    enroll, complete, favorite, rate, quiz, certified,
    saveCourse, removeCourse, approve, configure, record, updateInterests,
    loadNotes, changePassword, verifyCertificate,
    login, logout, register: registerUser, deleteAccount, updateProfile,
  };
}

type Store = ReturnType<typeof useAppState>;
const Context = createContext<Store | null>(null);

export function DemoProvider({ children }: { children: ReactNode }) {
  const state = useAppState();
  return (
    <Context.Provider value={state}>
      <div className={state.dark ? 'dark app-root' : 'app-root'}>{children}</div>
    </Context.Provider>
  );
}

export function useHub() {
  const value = useContext(Context);
  if (!value) throw new Error('Missing LearnHub provider.');
  return value;
}
