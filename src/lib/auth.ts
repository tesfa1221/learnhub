import { initialUsers, type Role } from './learnhub-data';

// ─── Types ─────────────────────────────────────────────────────────────────────
export type StoredUser = {
  id: string;
  name: string;
  email: string;
  passwordHash: string; // btoa(password)
  role: Role;
  active: boolean;
  interests: string[];
  createdAt: string;
};

const USERS_KEY   = 'lh_users';
const SESSION_KEY = 'lh_session';

// Demo passwords for seed accounts
const SEED_PASSWORDS: Record<string, string> = {
  'student':    'student123',
  'admin':      'admin123',
  'inst-sarah': 'instructor123',
  'inst-alex':  'instructor123',
  'inst-david': 'instructor123',
  'inst-rachel':'instructor123',
  'inst-james': 'instructor123',
};

// ─── Storage helpers ───────────────────────────────────────────────────────────
export function getStoredUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StoredUser[];
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch {
    // ignore malformed data
  }
  // Seed from initialUsers if localStorage is empty
  const seeded: StoredUser[] = initialUsers.map(u => ({
    id: u.id,
    name: u.name,
    email: u.email,
    passwordHash: btoa(SEED_PASSWORDS[u.id] ?? 'password123'),
    role: u.role,
    active: u.active,
    interests: u.interests,
    createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString(),
  }));
  saveStoredUsers(seeded);
  return seeded;
}

export function saveStoredUsers(users: StoredUser[]): void {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function getSession(): string | null {
  return localStorage.getItem(SESSION_KEY);
}

export function saveSession(userId: string): void {
  localStorage.setItem(SESSION_KEY, userId);
}

export function clearSession(): void {
  localStorage.removeItem(SESSION_KEY);
}

// ─── Auth actions ──────────────────────────────────────────────────────────────
export function register(
  name: string,
  email: string,
  password: string,
  role: Role,
  interests: string[],
): StoredUser {
  const trimmedEmail = email.trim().toLowerCase();
  const trimmedName  = name.trim();

  if (!trimmedName)                 throw new Error('Name is required.');
  if (!trimmedEmail)                throw new Error('Email is required.');
  if (password.length < 8)          throw new Error('Password must be at least 8 characters.');
  if (role === 'student' && interests.length === 0) {
    throw new Error('Select at least one interest.');
  }

  const users = getStoredUsers();
  if (users.some(u => u.email.toLowerCase() === trimmedEmail)) {
    throw new Error('An account with this email already exists.');
  }

  const newUser: StoredUser = {
    id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    name: trimmedName,
    email: trimmedEmail,
    passwordHash: btoa(password),
    role,
    active: true,
    interests,
    createdAt: new Date().toISOString(),
  };

  saveStoredUsers([...users, newUser]);
  saveSession(newUser.id);
  return newUser;
}

export function loginUser(email: string, password: string): StoredUser {
  const trimmedEmail = email.trim().toLowerCase();
  const users = getStoredUsers();
  const user  = users.find(u => u.email.toLowerCase() === trimmedEmail);

  if (!user)                       throw new Error('No account found with this email address.');
  if (!user.active)                throw new Error('This account has been deactivated.');
  if (user.passwordHash !== btoa(password)) throw new Error('Incorrect password.');

  saveSession(user.id);
  return user;
}

export function logoutUser(): void {
  clearSession();
}

export function getCurrentUser(): StoredUser | null {
  const id = getSession();
  if (!id) return null;
  const users = getStoredUsers();
  return users.find(u => u.id === id) ?? null;
}

export function updateStoredUser(updated: Partial<StoredUser> & { id: string }): StoredUser {
  const users = getStoredUsers();
  const idx   = users.findIndex(u => u.id === updated.id);
  if (idx === -1) throw new Error('User not found.');
  const merged = { ...users[idx]!, ...updated } as StoredUser;
  users[idx] = merged;
  saveStoredUsers(users);
  return merged;
}

export function deleteStoredUser(id: string): void {
  const users = getStoredUsers();
  saveStoredUsers(users.filter(u => u.id !== id));
  clearSession();
}
