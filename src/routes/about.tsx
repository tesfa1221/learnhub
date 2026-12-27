import { createFileRoute, Link } from '@tanstack/react-router';
import { GraduationCap } from 'lucide-react';
import { PublicNav } from '@/components/learnhub/PublicNav';
import { metadata } from '@/lib/learnhub-data';

export const Route = createFileRoute('/about')({
  head: () => metadata('About LearnHub'),
  component: About,
});

const team = [
  { name: 'Sarah Johnson',  role: 'Web Development Lead',         initials: 'SJ', bio: 'Sarah has 12 years of experience building web products at scale. She created LearnHub\'s web and mobile development curriculum.' },
  { name: 'Alex Morgan',    role: 'Design & UX Lead',             initials: 'AM', bio: 'Alex brings a decade of design systems and product design experience. He leads the UI/UX and Photography courses.' },
  { name: 'David Chen',     role: 'Data & Engineering Lead',      initials: 'DC', bio: 'David is a former ML engineer at a Fortune 500 company. He built all of LearnHub\'s data science, security, and cloud courses.' },
  { name: 'Rachel Adams',   role: 'Business & Growth Lead',       initials: 'RA', bio: 'Rachel spent 8 years in management consulting before joining LearnHub to teach business strategy and personal development.' },
  { name: 'James Wilson',   role: 'Creative Arts Lead',           initials: 'JW', bio: 'James is an award-winning photographer and marketing consultant. He leads the Photography and Marketing curriculum.' },
];

function About() {
  return (
    <div className="public-page">
      <PublicNav />

      <div className="public-page-hero">
        <div className="landing-section-label" style={{ color: 'var(--lime)', justifyContent: 'center', display: 'flex' }}>OUR STORY</div>
        <h1>Education should be<br />for everyone.</h1>
        <p>
          LearnHub started with a simple belief: great learning shouldn't be gated behind expensive
          subscriptions or geography. We're building the most accessible skills platform in the world.
        </p>
      </div>

      <div className="public-page-body">

        {/* Mission */}
        <section style={{ marginBottom: 72 }}>
          <div className="landing-section-label">OUR MISSION</div>
          <h2 style={{ fontFamily: "'Manrope',sans-serif", fontSize: 36, fontWeight: 800, letterSpacing: -1, marginBottom: 20, maxWidth: 700 }}>
            Helping people build skills that change their lives.
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32 }}>
            <div>
              <p style={{ fontSize: 14, lineHeight: 1.9, color: 'var(--muted-foreground)' }}>
                We believe that the right knowledge at the right time can completely change a person's
                trajectory. Whether you're switching careers, building a side project, or just satisfying
                your curiosity — LearnHub is here to support your journey.
              </p>
            </div>
            <div>
              <p style={{ fontSize: 14, lineHeight: 1.9, color: 'var(--muted-foreground)' }}>
                Our courses are built around practical application, not passive consumption. Every course
                comes with hands-on exercises, a final quiz, and a certificate you can share with the world.
                We track what matters: real learning, real progress.
              </p>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section style={{ background: 'var(--navy)', borderRadius: 16, padding: '48px 40px', marginBottom: 72, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
          {[
            { value: '50+',   label: 'Expert courses' },
            { value: '10',    label: 'Categories' },
            { value: '5',     label: 'Expert instructors' },
            { value: '100%',  label: 'Free forever' },
          ].map(s => (
            <div key={s.label} style={{ textAlign: 'center', color: 'var(--hero-text)' }}>
              <strong style={{ fontFamily: "'Manrope',sans-serif", fontSize: 36, fontWeight: 800, color: 'var(--lime)', display: 'block', letterSpacing: -1 }}>{s.value}</strong>
              <span style={{ fontSize: 13, color: 'color-mix(in oklch,var(--hero-text) 65%,transparent)' }}>{s.label}</span>
            </div>
          ))}
        </section>

        {/* Team */}
        <section style={{ marginBottom: 72 }}>
          <div className="landing-section-label">THE TEAM</div>
          <h2 style={{ fontFamily: "'Manrope',sans-serif", fontSize: 36, fontWeight: 800, letterSpacing: -1, marginBottom: 40 }}>
            Meet our instructors
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
            {team.map(t => (
              <div key={t.name} style={{ background: 'var(--card)', border: '1px solid var(--border)', borderRadius: 14, padding: 24 }}>
                <div style={{ width: 52, height: 52, borderRadius: '50%', background: 'var(--navy)', color: 'var(--lime)', display: 'grid', placeItems: 'center', fontFamily: "'Manrope',sans-serif", fontWeight: 800, fontSize: 16, marginBottom: 16 }}>
                  {t.initials}
                </div>
                <strong style={{ fontFamily: "'Manrope',sans-serif", fontSize: 15, fontWeight: 700, display: 'block', marginBottom: 4 }}>{t.name}</strong>
                <span style={{ fontSize: 11, color: 'var(--green)', fontWeight: 600, letterSpacing: .5, display: 'block', marginBottom: 12 }}>{t.role}</span>
                <p style={{ fontSize: 12, color: 'var(--muted-foreground)', lineHeight: 1.7, margin: 0 }}>{t.bio}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech stack */}
        <section style={{ background: 'var(--secondary)', border: '1px solid var(--border)', borderRadius: 14, padding: 32, marginBottom: 72 }}>
          <div className="landing-section-label">TECHNOLOGY</div>
          <h2 style={{ fontFamily: "'Manrope',sans-serif", fontSize: 24, fontWeight: 700, marginBottom: 20 }}>
            Built with modern tools
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
            {[
              { name: 'TanStack Start', desc: 'Full-stack React framework with file-based routing' },
              { name: 'React 19',       desc: 'UI components with the latest concurrent features' },
              { name: 'Tailwind CSS v4',desc: 'Utility-first CSS with custom design tokens' },
              { name: 'TypeScript',     desc: 'End-to-end type safety across the entire codebase' },
              { name: 'Vitest',         desc: 'Fast, modern unit testing for all business logic' },
              { name: 'Hybrid CF+CBF',  desc: 'Custom recommendation engine — pure TypeScript, no ML servers' },
            ].map(s => (
              <div key={s.name} style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{ width: 8, height: 8, borderRadius: 2, background: 'var(--green)', marginTop: 4, flexShrink: 0 }} />
                <div>
                  <strong style={{ fontSize: 12, display: 'block', marginBottom: 2 }}>{s.name}</strong>
                  <span style={{ fontSize: 11, color: 'var(--muted-foreground)' }}>{s.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div style={{ textAlign: 'center' }}>
          <div className="landing-section-label" style={{ display: 'flex', justifyContent: 'center' }}>JOIN US</div>
          <h2 style={{ fontFamily: "'Manrope',sans-serif", fontSize: 32, fontWeight: 800, letterSpacing: -1, marginBottom: 16 }}>
            Ready to start learning?
          </h2>
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/signup" className="btn primary" style={{ fontSize: 13, padding: '12px 24px' }}>Get started free</Link>
            <Link to="/courses" className="btn" style={{ fontSize: 13, padding: '12px 24px' }}>Browse courses</Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '32px 28px' }}>
        <div className="landing-footer" style={{ maxWidth: 1100 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, fontFamily: "'Manrope',sans-serif", fontSize: 20, fontWeight: 800, letterSpacing: -0.8 }}>
            <span style={{ width: 30, height: 32, borderRadius: 8, background: 'var(--navy)', color: 'var(--lime)', display: 'grid', placeItems: 'center' }}>
              <GraduationCap size={18} />
            </span>
            LearnHub<span style={{ color: 'var(--green)', marginLeft: -8 }}>.</span>
          </div>
          <div className="landing-footer-links">
            <Link to="/courses">Courses</Link>
            <Link to="/about">About</Link>
            <Link to="/pricing">Pricing</Link>
          </div>
          <small>© {new Date().getFullYear()} LearnHub. Keep your curiosity alive.</small>
        </div>
      </footer>
    </div>
  );
}
