import { useState } from 'react';
import { Link, useRouterState } from '@tanstack/react-router';
import { GraduationCap, Menu, X } from 'lucide-react';
import { useHub } from './store';

export function PublicNav() {
  const hub = useHub();
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: s => s.location.pathname });

  return (
    <nav className="public-nav">
      <div className="public-nav-inner">
        <Link to="/" className="brand public-brand">
          <span className="brand-mark"><GraduationCap size={21} /></span>
          LearnHub<span className="brand-dot">.</span>
        </Link>

        <div className={`public-nav-links ${open ? 'is-open' : ''}`}>
          <Link
            to="/courses"
            className={`public-nav-link ${path === '/courses' ? 'active' : ''}`}
            onClick={() => setOpen(false)}
          >
            Courses
          </Link>
          <Link
            to="/about"
            className={`public-nav-link ${path === '/about' ? 'active' : ''}`}
            onClick={() => setOpen(false)}
          >
            About
          </Link>
          <Link
            to="/pricing"
            className={`public-nav-link ${path === '/pricing' ? 'active' : ''}`}
            onClick={() => setOpen(false)}
          >
            Pricing
          </Link>
        </div>

        <div className="public-nav-actions">
          {hub.user ? (
            <Link to="/dashboard" className="btn primary" style={{ fontSize: 12 }}>
              Go to dashboard
            </Link>
          ) : (
            <>
              <Link to="/login" className="btn" style={{ fontSize: 12 }}>
                Log in
              </Link>
              <Link to="/signup" className="btn primary" style={{ fontSize: 12 }}>
                Get started free
              </Link>
            </>
          )}
        </div>

        <button
          className="public-nav-toggle icon-button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(v => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="public-nav-mobile">
          <Link to="/courses"  className="public-nav-link" onClick={() => setOpen(false)}>Courses</Link>
          <Link to="/about"    className="public-nav-link" onClick={() => setOpen(false)}>About</Link>
          <Link to="/pricing"  className="public-nav-link" onClick={() => setOpen(false)}>Pricing</Link>
          <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
            {hub.user ? (
              <Link to="/dashboard" className="btn primary" onClick={() => setOpen(false)} style={{ flex: 1, justifyContent: 'center' }}>
                Go to dashboard
              </Link>
            ) : (
              <>
                <Link to="/login"  className="btn" onClick={() => setOpen(false)} style={{ flex: 1, justifyContent: 'center' }}>Log in</Link>
                <Link to="/signup" className="btn primary" onClick={() => setOpen(false)} style={{ flex: 1, justifyContent: 'center' }}>Sign up</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
