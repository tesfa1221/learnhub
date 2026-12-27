/** Real REST integration boundary. Demo state never masquerades as server data. */
import type { Course, Interaction, Question, Role, User } from './learnhub-data';
import { API_BASE } from './api-mode';

const TOKEN_KEY = 'lh_token';

export function getToken(): string | null {
  try { return localStorage.getItem(TOKEN_KEY); } catch { return null; }
}

export function setToken(token: string): void {
  try { localStorage.setItem(TOKEN_KEY, token); } catch { /* ignore */ }
}

export function clearToken(): void {
  try { localStorage.removeItem(TOKEN_KEY); } catch { /* ignore */ }
}

export type ApiUser = User;
export type ApiCourse = Course & { ratingCount?: number };
export type CertificateSummary = { code: string; courseId: string; score: number; issuedAt: string };
export type QuizReview = { correct: number[]; correctness: boolean[] };

export class LearnHubApi {
  constructor(private baseUrl: string, private token: () => string | null) {}

  async request<T>(path: string, method = 'GET', body?: unknown): Promise<T> {
    const token = this.token();
    const response = await fetch(`${this.baseUrl.replace(/\/$/, '')}${path}`, {
      method,
      headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });
    if (!response.ok) {
      let message = `LearnHub API request failed (${response.status}).`;
      try {
        const payload = (await response.json()) as { error?: unknown };
        if (typeof payload.error === 'string' && payload.error.length > 0) message = payload.error;
      } catch { /* keep the status-bound message */ }
      throw new Error(message);
    }
    return response.json() as Promise<T>;
  }

  // ── Auth ────────────────────────────────────────────────────────────────────
  register(input: { name: string; email: string; password: string; role: Role; interests: string[] }) {
    return this.request<{ token: string; user: ApiUser }>('/api/auth/register', 'POST', input);
  }
  login(email: string, password: string) {
    return this.request<{ token: string; user: ApiUser }>('/api/auth/login', 'POST', { email, password });
  }
  me() {
    return this.request<{ user: ApiUser }>('/api/auth/me');
  }
  updateProfile(name: string, email: string) {
    return this.request<{ user: ApiUser }>('/api/auth/profile', 'PATCH', { name, email });
  }
  changePassword(currentPassword: string, newPassword: string) {
    return this.request<{ ok: boolean }>('/api/auth/password', 'PATCH', { currentPassword, newPassword });
  }
  deleteAccount() {
    return this.request<{ ok: boolean }>('/api/auth/account', 'DELETE');
  }

  // ── Courses ─────────────────────────────────────────────────────────────────
  listCourses(params: Record<string, string | number> = {}) {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => query.set(key, String(value)));
    const suffix = query.toString();
    return this.request<{ items: ApiCourse[]; total: number; page: number; pages: number }>(
      `/api/courses${suffix ? `?${suffix}` : ''}`,
    );
  }
  getCourse(id: string) {
    return this.request<{ course: ApiCourse }>(`/api/courses/${encodeURIComponent(id)}`);
  }
  createCourse(course: Course) {
    return this.request<{ course: ApiCourse }>('/api/courses', 'POST', coursePayload(course));
  }
  updateCourse(id: string, course: Course) {
    return this.request<{ course: ApiCourse }>(`/api/courses/${encodeURIComponent(id)}`, 'PATCH', coursePayload(course));
  }
  deleteCourse(id: string) {
    return this.request<{ ok: boolean }>(`/api/courses/${encodeURIComponent(id)}`, 'DELETE');
  }
  submitCourse(id: string) {
    return this.request<{ course: ApiCourse }>(`/api/courses/${encodeURIComponent(id)}/submit`, 'POST');
  }
  reorderLessons(id: string, lessonIds: string[]) {
    return this.request<{ course: ApiCourse }>(`/api/courses/${encodeURIComponent(id)}/lessons/reorder`, 'PATCH', { lessonIds });
  }
  approveCourse(id: string) {
    return this.request<{ course: ApiCourse }>(`/api/admin/courses/${encodeURIComponent(id)}/approve`, 'POST');
  }
  rejectCourse(id: string, reason: string) {
    return this.request<{ course: ApiCourse }>(`/api/admin/courses/${encodeURIComponent(id)}/reject`, 'POST', { reason });
  }

  // ── Enrollments / progress ──────────────────────────────────────────────────
  enroll(courseId: string) {
    return this.request<{ ok: boolean }>(`/api/enrollments/${encodeURIComponent(courseId)}`, 'POST');
  }
  listEnrollments() {
    return this.request<{ enrolled: string[]; scores: Record<string, number>; ratings: Record<string, number>; certificates: CertificateSummary[] }>('/api/enrollments/me');
  }
  progress(courseId: string) {
    return this.request<{ courseId: string; lessons: { lessonId: string; completed: boolean }[]; percent: number }>(
      `/api/enrollments/me/${encodeURIComponent(courseId)}/progress`,
    );
  }

  // ── Engagement ──────────────────────────────────────────────────────────────
  completeLesson(lessonId: string) {
    return this.request<{ ok: boolean; certificate: string | null }>(`/api/completions/${encodeURIComponent(lessonId)}`, 'POST');
  }
  listFavorites() {
    return this.request<{ favorites: string[] }>('/api/favorites/me');
  }
  toggleFavorite(courseId: string) {
    return this.request<{ favorites: string[]; added: boolean }>(`/api/favorites/${encodeURIComponent(courseId)}`, 'POST');
  }
  rateCourse(courseId: string, rating: number) {
    return this.request<{ ok: boolean; rating: number; ratingCount: number }>(`/api/ratings/${encodeURIComponent(courseId)}`, 'POST', { rating });
  }
  getNote(lessonId: string) {
    return this.request<{ note: string }>(`/api/notes/me/${encodeURIComponent(lessonId)}`);
  }
  saveNote(lessonId: string, note: string) {
    return this.request<{ ok: boolean }>(`/api/notes/me/${encodeURIComponent(lessonId)}`, 'PUT', { note });
  }

  // ── Quizzes ─────────────────────────────────────────────────────────────────
  getQuiz(courseId: string) {
    return this.request<{ courseId: string; passing: number; questions: { prompt: string; options: string[] }[] }>(
      `/api/courses/${encodeURIComponent(courseId)}/quiz`,
    );
  }
  submitQuiz(courseId: string, answers: number[]) {
    return this.request<{ score: number; passed: boolean; correct: number[]; correctness: boolean[]; certificate: string | null }>(
      `/api/courses/${encodeURIComponent(courseId)}/quiz`,
      'POST',
      { answers },
    );
  }

  // ── Certificates ────────────────────────────────────────────────────────────
  listCertificates() {
    return this.request<{ certificates: CertificateSummary[] }>('/api/certificates/me');
  }
  verifyCertificate(code: string) {
    return this.request<{ valid: boolean; code: string; score: number; issuedAt: string; userName: string; courseTitle: string }>(
      `/api/certificates/verify/${encodeURIComponent(code)}`,
    );
  }

  // ── Interests / users ───────────────────────────────────────────────────────
  updateInterests(interests: string[]) {
    return this.request<{ interests: string[] }>('/api/interests/me', 'PUT', { interests });
  }
  listUsers(q = '', role = '') {
    const query = new URLSearchParams();
    if (q) query.set('q', q);
    if (role) query.set('role', role);
    const suffix = query.toString();
    return this.request<{ users: ApiUser[] }>(`/api/users${suffix ? `?${suffix}` : ''}`);
  }
  userStats() {
    return this.request<{ stats: Record<string, number> }>('/api/users/stats');
  }
  setUserStatus(id: string, active: boolean) {
    return this.request<{ user: ApiUser }>(`/api/users/${encodeURIComponent(id)}/status`, 'POST', { active });
  }

  // ── Recommendations ──────────────────────────────────────────────────────────
  myRecommendations() {
    return this.request<{ items: { course: ApiCourse; score: number; method: string; reason: string; cf: number; cbf: number }[] }>('/api/recommendations/me');
  }
  interactions() {
    return this.request<{ interactions: Interaction[] }>('/api/recommendations/interactions');
  }
  weights() {
    return this.request<{ cf: number; cbf: number }>('/api/admin/recommendations/weights');
  }
  updateWeights(cfWeight: number) {
    return this.request<{ cf: number; cbf: number }>('/api/admin/recommendations/weights', 'PUT', { cfWeight });
  }
  evaluate() {
    return this.request<{ results: { name: string; precision: number; recall: number; f1: number; samples: number }[] }>('/api/admin/recommendations/evaluate');
  }

  // ── Uploads ─────────────────────────────────────────────────────────────────
  async uploadFile(file: File): Promise<{ url: string; key?: string }> {
    const token = this.token();
    const form = new FormData();
    form.append('file', file);
    const response = await fetch(`${this.baseUrl.replace(/\/$/, '')}/api/uploads`, {
      method: 'POST',
      headers: token ? { Authorization: `Bearer ${token}` } : {},
      body: form,
    });
    if (!response.ok) {
      let message = `LearnHub API request failed (${response.status}).`;
      try {
        const payload = (await response.json()) as { error?: unknown };
        if (typeof payload.error === 'string' && payload.error.length > 0) message = payload.error;
      } catch { /* keep the status-bound message */ }
      throw new Error(message);
    }
    return response.json() as Promise<{ url: string; key?: string }>;
  }
}

export function coursePayload(course: Course) {
  return {
    id: course.id,
    title: course.title,
    description: course.description,
    category: course.category,
    difficulty: course.difficulty,
    image: course.image,
    duration: course.duration,
    passing: course.passing,
    tags: course.tags,
    status: course.status === 'draft' || course.status === 'pending' ? course.status : 'pending',
    lessons: course.lessons.map(l => ({
      id: l.id, title: l.title, content: l.content, video: l.video, image: l.image, duration: l.duration,
    })),
    questions: course.questions.map((q: Question) => ({
      prompt: q.prompt, options: q.options, correct: q.correct,
    })),
  };
}

export const learnhubApi = new LearnHubApi(API_BASE, getToken);
