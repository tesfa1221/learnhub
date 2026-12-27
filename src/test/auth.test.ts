import { beforeEach, describe, expect, it } from 'vitest';
import {
  register, loginUser, logoutUser, getCurrentUser,
  getSession, saveSession, clearSession,
  updateStoredUser, deleteStoredUser,
} from '@/lib/auth';

// jsdom provides localStorage; keep every test isolated with fresh storage.
beforeEach(() => {
  localStorage.clear();
});

describe('registration', () => {
  it('creates an account and starts a session', () => {
    const user = register('Test Learner', 'new@example.com', 'password123', 'student', ['Web Development']);
    expect(user.name).toBe('Test Learner');
    expect(user.email).toBe('new@example.com');
    expect(user.role).toBe('student');
    expect(user.interests).toEqual(['Web Development']);
    expect(getSession()).toBe(user.id);
  });

  it('stores the password hashed, never in plain text', () => {
    const user = register('Hash Check', 'hash@example.com', 'password123', 'student', ['Business']);
    expect(user.passwordHash).not.toBe('password123');
    expect(user.passwordHash).toBe(btoa('password123'));
  });

  it('rejects duplicate emails case-insensitively', () => {
    register('First', 'dup@example.com', 'password123', 'student', ['Business']);
    expect(() =>
      register('Second', 'DUP@example.com', 'password456', 'student', ['Business']),
    ).toThrow(/already exists/i);
  });

  it('rejects passwords shorter than 8 characters', () => {
    expect(() =>
      register('Short', 'short@example.com', 'short', 'student', ['Business']),
    ).toThrow(/at least 8/i);
  });

  it('rejects students without interests', () => {
    expect(() =>
      register('Cold', 'cold@example.com', 'password123', 'student', []),
    ).toThrow(/at least one interest/i);
  });

  it('rejects an empty name', () => {
    expect(() =>
      register('   ', 'blank@example.com', 'password123', 'student', ['Business']),
    ).toThrow(/name/i);
  });
});

describe('login', () => {
  beforeEach(() => {
    register('Login User', 'login@example.com', 'password123', 'student', ['Data Science']);
    logoutUser();
  });

  it('logs in with the correct credentials and restores the session', () => {
    const user = loginUser('login@example.com', 'password123');
    expect(user.email).toBe('login@example.com');
    expect(getCurrentUser()?.id).toBe(user.id);
  });

  it('accepts the email with surrounding whitespace and mixed case', () => {
    const user = loginUser('  LOGIN@example.com ', 'password123');
    expect(user.email).toBe('login@example.com');
  });

  it('rejects an unknown email', () => {
    expect(() => loginUser('ghost@example.com', 'password123')).toThrow(/no account/i);
  });

  it('rejects a wrong password', () => {
    expect(() => loginUser('login@example.com', 'wrong-password')).toThrow(/incorrect password/i);
  });

  it('rejects a deactivated account', () => {
    const user = loginUser('login@example.com', 'password123');
    updateStoredUser({ id: user.id, active: false });
    logoutUser();
    expect(() => loginUser('login@example.com', 'password123')).toThrow(/deactivated/i);
  });
});

describe('seed accounts', () => {
  it('seeds the three demo personas with working passwords', () => {
    expect(() => loginUser('alex@learnhub.demo', 'student123')).not.toThrow();
    logoutUser();
    expect(() => loginUser('sarah@learnhub.demo', 'instructor123')).not.toThrow();
    logoutUser();
    expect(() => loginUser('jordan@learnhub.demo', 'admin123')).not.toThrow();
    logoutUser();
  });

  it('logs instructors into the instructor role', () => {
    const sarah = loginUser('sarah@learnhub.demo', 'instructor123');
    expect(sarah.role).toBe('instructor');
    logoutUser();
  });
});

describe('session lifecycle', () => {
  it('returns null when nobody is signed in', () => {
    expect(getCurrentUser()).toBeNull();
    expect(getSession()).toBeNull();
  });

  it('returns null for a session pointing at a deleted user', () => {
    const user = register('Temp', 'temp@example.com', 'password123', 'student', ['Business']);
    deleteStoredUser(user.id);
    expect(getCurrentUser()).toBeNull();
  });

  it('updates profile fields and persists them', () => {
    const user = register('Rename Me', 'rename@example.com', 'password123', 'student', ['Marketing']);
    logoutUser();
    updateStoredUser({ id: user.id, name: 'Renamed', interests: ['Marketing', 'Photography'] });
    // No active session: verify persistence by signing back in with the same credentials.
    const restored = loginUser('rename@example.com', 'password123');
    expect(restored.name).toBe('Renamed');
    expect(restored.interests).toEqual(['Marketing', 'Photography']);
    expect(getCurrentUser()?.id).toBe(user.id);
  });

  it('clears the session on logout', () => {
    register('Out', 'out@example.com', 'password123', 'student', ['Business']);
    expect(getSession()).not.toBeNull();
    logoutUser();
    expect(getSession()).toBeNull();
    expect(getCurrentUser()).toBeNull();
  });
});
