import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useState, useEffect, type FormEvent } from 'react';
import { GraduationCap, Eye, EyeOff, Check, ArrowLeft } from 'lucide-react';
import { useHub } from '@/components/learnhub/store';
import { categories, metadata, type Role } from '@/lib/learnhub-data';

export const Route = createFileRoute('/signup')({
  head: () => metadata('Create your account'),
  component: Signup,
});

type Step1 = { name: string; email: string; password: string; confirm: string; role: Role };
type FieldErrors = Partial<Record<keyof Step1 | 'interests' | 'general', string>>;

function Signup() {
  const hub = useHub();
  const navigate = useNavigate();

  const [step, setStep] = useState<1 | 2>(1);
  const [form, setForm] = useState<Step1>({ name: '', email: '', password: '', confirm: '', role: 'student' });
  const [interests, setInterests] = useState<string[]>([]);
  const [showPw, setShowPw]       = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [errors, setErrors]       = useState<FieldErrors>({});
  const [loading, setLoading]     = useState(false);

  // If already logged in, redirect
  useEffect(() => {
    if (hub.ready && hub.user) {
      void navigate({ to: '/dashboard' });
    }
  }, [hub.ready, hub.user, navigate]);

  function set(key: keyof Step1, value: string) {
    setForm(prev => ({ ...prev, [key]: value }));
    setErrors(prev => { const copy = { ...prev }; delete copy[key]; delete copy['general']; return copy; });
  }

  function validateStep1(): boolean {
    const errs: FieldErrors = {};
    if (!form.name.trim())         errs.name     = 'Name is required.';
    if (!form.email.trim())        errs.email    = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(form.email)) errs.email = 'Enter a valid email address.';
    if (!form.password)            errs.password = 'Password is required.';
    else if (form.password.length < 8) errs.password = 'Password must be at least 8 characters.';
    if (form.password !== form.confirm) errs.confirm = 'Passwords do not match.';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  function handleStep1(e: FormEvent) {
    e.preventDefault();
    if (!validateStep1()) return;
    if (form.role === 'instructor') {
      // Instructors skip interest selection, register directly
      void submit([]);
    } else {
      setStep(2);
    }
  }

  function toggleInterest(cat: string) {
    setInterests(prev =>
      prev.includes(cat) ? prev.filter(x => x !== cat) : [...prev, cat],
    );
    setErrors(prev => { const copy = { ...prev }; delete copy['interests']; return copy; });
  }

  async function submit(selectedInterests: string[]) {
    if (form.role === 'student' && selectedInterests.length === 0) {
      setErrors(prev => ({ ...prev, interests: 'Select at least one interest.' }));
      return;
    }
    setLoading(true);
    setErrors({});
    try {
      await hub.register(form.name.trim(), form.email.trim(), form.password, form.role, selectedInterests);
      void navigate({ to: '/dashboard' });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Registration failed. Please try again.';
      setErrors({ general: msg });
      setStep(1);
    } finally {
      setLoading(false);
    }
  }

  function handleStep2(e: FormEvent) {
    e.preventDefault();
    void submit(interests);
  }

  if (!hub.ready) return null;

  return (
    <div className="auth-layout">
      <div className="auth-story">
        <Link to="/" className="brand" style={{ color: 'var(--hero-text)' }}>
          <span className="brand-mark"><GraduationCap size={23} /></span>
          LearnHub<span className="brand-dot">.</span>
        </Link>
        <h1>Start your<br />learning <em>journey.</em></h1>
        <p>50+ expert-led courses, real certificates, and a community of curious learners — all free, always.</p>
        <ul style={{ listStyle: 'none', padding: 0, margin: 'auto 0 0', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {['Free to join, free to learn', 'Earn real certificates', 'Track your progress', 'Learn at your own pace'].map(item => (
            <li key={item} style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: 12, color: 'color-mix(in oklch,var(--hero-text) 70%,transparent)' }}>
              <Check size={14} style={{ color: 'var(--lime)' }} />{item}
            </li>
          ))}
        </ul>
      </div>

      <div className="auth-form-wrap">
        <div className="auth-form">
          {/* Step indicator */}
          <div className="auth-steps">
            <div className={`auth-step ${step === 1 ? 'active' : ''}`}>
              <span className="auth-step-num">1</span>
              Your details
            </div>
            {form.role === 'student' && (
              <>
                <div className="auth-step-divider" />
                <div className={`auth-step ${step === 2 ? 'active' : ''}`}>
                  <span className="auth-step-num">2</span>
                  Interests
                </div>
              </>
            )}
          </div>

          {errors.general && <div className="error-text" role="alert">{errors.general}</div>}

          {step === 1 ? (
            <>
              <h1>Create your account</h1>
              <p>Join thousands of learners. It's free, always.</p>

              <form onSubmit={handleStep1} noValidate>
                <label className="field">
                  Full name
                  <input
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={e => set('name', e.target.value)}
                    placeholder="Your full name"
                    aria-invalid={!!errors.name}
                  />
                  {errors.name && <span className="auth-field-error">{errors.name}</span>}
                </label>

                <label className="field">
                  Email address
                  <input
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={e => set('email', e.target.value)}
                    placeholder="you@example.com"
                    aria-invalid={!!errors.email}
                  />
                  {errors.email && <span className="auth-field-error">{errors.email}</span>}
                </label>

                <label className="field">
                  Password
                  <div className="password-wrap">
                    <input
                      type={showPw ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={form.password}
                      onChange={e => set('password', e.target.value)}
                      placeholder="Minimum 8 characters"
                      aria-invalid={!!errors.password}
                    />
                    <button type="button" className="password-toggle" aria-label={showPw ? 'Hide password' : 'Show password'} onClick={() => setShowPw(v => !v)}>
                      {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {errors.password && <span className="auth-field-error">{errors.password}</span>}
                </label>

                <label className="field">
                  Confirm password
                  <div className="password-wrap">
                    <input
                      type={showConfirm ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={form.confirm}
                      onChange={e => set('confirm', e.target.value)}
                      placeholder="Repeat your password"
                      aria-invalid={!!errors.confirm}
                    />
                    <button type="button" className="password-toggle" aria-label={showConfirm ? 'Hide' : 'Show'} onClick={() => setShowConfirm(v => !v)}>
                      {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  {errors.confirm && <span className="auth-field-error">{errors.confirm}</span>}
                </label>

                <div style={{ marginBottom: 18 }}>
                  <div style={{ fontSize: 12, marginBottom: 10 }}>I want to</div>
                  <div className="role-select-grid">
                    <button
                      type="button"
                      className={`role-option ${form.role === 'student' ? 'selected' : ''}`}
                      onClick={() => set('role', 'student')}
                    >
                      <strong>Learn</strong>
                      <span>Enroll in courses, track progress, earn certificates</span>
                    </button>
                    <button
                      type="button"
                      className={`role-option ${form.role === 'instructor' ? 'selected' : ''}`}
                      onClick={() => set('role', 'instructor')}
                    >
                      <strong>Teach</strong>
                      <span>Create courses and reach thousands of learners</span>
                    </button>
                  </div>
                </div>

                <button className="btn primary" type="submit" disabled={loading}>
                  {form.role === 'student' ? 'Next: choose interests' : (loading ? 'Creating account…' : 'Create account')}
                </button>
              </form>
            </>
          ) : (
            <>
              <button
                type="button"
                className="btn"
                style={{ marginBottom: 16, gap: 7, alignSelf: 'flex-start' }}
                onClick={() => setStep(1)}
              >
                <ArrowLeft size={14} /> Back
              </button>
              <h1>What do you want to learn?</h1>
              <p>Select at least one topic. This helps us recommend the right courses for you.</p>

              <form onSubmit={handleStep2}>
                <div className="interest-grid">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      type="button"
                      className={`interest-chip ${interests.includes(cat) ? 'selected' : ''}`}
                      onClick={() => toggleInterest(cat)}
                    >
                      {interests.includes(cat) && <Check size={12} />}
                      {cat}
                    </button>
                  ))}
                </div>
                {errors.interests && <div className="auth-field-error" style={{ marginBottom: 12 }}>{errors.interests}</div>}

                <button
                  className="btn primary"
                  type="submit"
                  disabled={loading || interests.length === 0}
                >
                  {loading ? 'Creating account…' : `Create account${interests.length > 0 ? ` with ${interests.length} interest${interests.length > 1 ? 's' : ''}` : ''}`}
                </button>
              </form>
            </>
          )}

          <small style={{ marginTop: 20, display: 'block', textAlign: 'center' }}>
            Already have an account? <Link to="/login" style={{ color: 'var(--green)' }}>Sign in →</Link>
          </small>
        </div>
      </div>
    </div>
  );
}
