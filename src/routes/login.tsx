import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useState, useEffect, type FormEvent } from 'react';
import { GraduationCap, Eye, EyeOff, BookOpen, Award, Users, ChevronDown, ChevronUp } from 'lucide-react';
import { useHub } from '@/components/learnhub/store';
import { metadata } from '@/lib/learnhub-data';
import { toast } from 'sonner';

export const Route = createFileRoute('/login')({
  head: () => metadata('Sign in'),
  component: Login,
});

type DemoAccount = { name: string; email: string; password: string; role: string; description: string };

const demoAccounts: DemoAccount[] = [
  { name: 'Alex Johnson',  email: 'alex@learnhub.demo',   password: 'student123',    role: 'Student',       description: 'Explore courses, track progress, earn certificates.' },
  { name: 'Sarah Johnson', email: 'sarah@learnhub.demo',  password: 'instructor123', role: 'Instructor',    description: 'Build and manage courses, view learner analytics.' },
  { name: 'Jordan Lee',    email: 'jordan@learnhub.demo', password: 'admin123',      role: 'Administrator', description: 'Approve content, manage users, tune recommendations.' },
];

function Login() {
  const hub = useHub();
  const navigate = useNavigate();
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw]     = useState(false);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [showDemo, setShowDemo] = useState(false);

  // If already logged in, go to dashboard
  useEffect(() => {
    if (hub.ready && hub.user) {
      void navigate({ to: '/dashboard' });
    }
  }, [hub.ready, hub.user, navigate]);

  function validate(): boolean {
    const errs: { email?: string; password?: string } = {};
    if (!email.trim()) errs.email = 'Email is required.';
    else if (!/\S+@\S+\.\S+/.test(email)) errs.email = 'Enter a valid email address.';
    if (!password) errs.password = 'Password is required.';
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    if (!validate()) return;
    setLoading(true);
    try {
      await hub.login(email.trim(), password);
      void navigate({ to: '/dashboard' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  async function pickDemo(acc: DemoAccount) {
    setLoading(true);
    setError('');
    try {
      await hub.login(acc.email, acc.password);
      void navigate({ to: '/dashboard' });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Demo login failed.');
    } finally {
      setLoading(false);
    }
  }

  function handleForgotPassword() {
    toast.info('Password reset is not available in this demo.');
  }

  if (!hub.ready) return null;

  return (
    <div className="auth-layout">
      <div className="auth-story">
        <Link to="/" className="brand" style={{ color: 'var(--hero-text)' }}>
          <span className="brand-mark"><GraduationCap size={23} /></span>
          LearnHub<span className="brand-dot">.</span>
        </Link>
        <h1>Your next chapter<br />starts <em>here.</em></h1>
        <p>Build new skills, follow your curiosity, and become the person you want to be — one lesson at a time.</p>
        <div style={{ display: 'flex', gap: 24, marginTop: 'auto', flexWrap: 'wrap' }}>
          {[
            { Icon: BookOpen, label: '50 courses' },
            { Icon: Award,    label: 'Certificates' },
            { Icon: Users,    label: 'Community' },
          ].map(({ Icon, label }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11, opacity: .7 }}>
              <Icon size={15} />{label}
            </div>
          ))}
        </div>
      </div>

      <div className="auth-form-wrap">
        <div className="auth-form">
          <h1>Welcome back</h1>
          <p>Sign in to your account to continue learning.</p>

          {error && <div className="error-text" role="alert">{error}</div>}

          <form onSubmit={handleSubmit} noValidate>
            <label className="field">
              Email address
              <input
                type="email"
                autoComplete="email"
                value={email}
                onChange={e => { setEmail(e.target.value); setFieldErrors(prev => { const { email: _, ...rest } = prev; return rest; }); }}
                placeholder="you@example.com"
                aria-invalid={!!fieldErrors.email}
              />
              {fieldErrors.email && <span className="auth-field-error">{fieldErrors.email}</span>}
            </label>

            <label className="field">
              <span style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                Password
                <button type="button" className="auth-demo-toggle" onClick={handleForgotPassword}>
                  Forgot password?
                </button>
              </span>
              <div className="password-wrap">
                <input
                  type={showPw ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={e => { setPassword(e.target.value); setFieldErrors(prev => { const { password: _, ...rest } = prev; return rest; }); }}
                  placeholder="Enter your password"
                  aria-invalid={!!fieldErrors.password}
                />
                <button type="button" className="password-toggle" aria-label={showPw ? 'Hide password' : 'Show password'} onClick={() => setShowPw(v => !v)}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {fieldErrors.password && <span className="auth-field-error">{fieldErrors.password}</span>}
            </label>

            <button className="btn primary" type="submit" disabled={loading} style={{ marginTop: 4 }}>
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <div className="auth-demo" style={{ marginTop: 20 }}>
            <button
              type="button"
              className="auth-demo-toggle"
              style={{ display: 'flex', alignItems: 'center', gap: 5 }}
              onClick={() => setShowDemo(v => !v)}
            >
              {showDemo ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              Try a demo account
            </button>
            {showDemo && (
              <div style={{ marginTop: 10, display: 'grid', gap: 8 }}>
                {demoAccounts.map(a => (
                  <button
                    key={a.email}
                    type="button"
                    className="btn"
                    disabled={loading}
                    style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 3, padding: '12px 14px', textAlign: 'left' }}
                    onClick={() => void pickDemo(a)}
                  >
                    <strong style={{ fontSize: 12 }}>{a.name} · {a.role}</strong>
                    <span style={{ fontSize: 10, color: 'var(--muted-foreground)' }}>{a.email}</span>
                    <span style={{ fontSize: 10, color: 'var(--muted-foreground)', fontWeight: 400 }}>{a.description}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <small style={{ marginTop: 20, display: 'block', textAlign: 'center' }}>
            Don't have an account? <Link to="/signup" style={{ color: 'var(--green)' }}>Sign up free →</Link>
          </small>
        </div>
      </div>
    </div>
  );
}
