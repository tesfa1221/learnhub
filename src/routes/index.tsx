import { createFileRoute, Link, useNavigate } from '@tanstack/react-router';
import { useEffect } from 'react';
import { GraduationCap, BookOpen, Award, ArrowRight, CheckCircle2, Star } from 'lucide-react';
import { useHub } from '@/components/learnhub/store';
import { PublicNav } from '@/components/learnhub/PublicNav';
import { CourseCard } from '@/components/learnhub/shared';
import { metadata } from '@/lib/learnhub-data';

export const Route = createFileRoute('/')({
  head: () => metadata('Learn anything. Grow everywhere.'),
  component: Landing,
});

const heroImage = 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000&q=80';

function Landing() {
  const hub = useHub();
  const navigate = useNavigate();

  // If authenticated, redirect to dashboard
  useEffect(() => {
    if (hub.ready && hub.user) {
      void navigate({ to: '/dashboard' });
    }
  }, [hub.ready, hub.user, navigate]);

  if (!hub.ready) return null;
  if (hub.user) return null; // Will redirect

  const featured = hub.courses.filter(c => c.status === 'approved').slice(0, 6);

  return (
    <div className="landing">
      <PublicNav />

      {/* Hero */}
      <section className="landing-hero landing-container">
            <div className="landing-hero-text">
              <div className="landing-section-label">YOUR NEXT CHAPTER STARTS HERE</div>
              <h1>Learn anything.<br /><em>Grow</em> everywhere.</h1>
              <p>
                Build real skills with expert-led courses. Follow your curiosity, track
                your progress, and earn certificates — all free, at your own pace.
              </p>
              <div className="landing-hero-cta">
                <Link to="/signup" className="btn primary" style={{ fontSize: 13, padding: '13px 24px' }}>
                  Get started free <ArrowRight size={16} />
                </Link>
                <Link to="/courses" className="btn" style={{ fontSize: 13, padding: '13px 24px' }}>
                  Browse courses
                </Link>
              </div>
            </div>

            <div className="landing-hero-photo-wrap">
              <img
                className="landing-hero-photo"
                src={heroImage}
                alt="Learners collaborating on a course project"
                loading="eager"
                fetchPriority="high"
                onError={e => { (e.target as HTMLImageElement).style.visibility = 'hidden'; }}
              />
              <div className="landing-hero-card">
                <div className="landing-hero-card-title">React: From Zero to Hero</div>
                <div className="landing-hero-card-meta">
                  <span>Web Development</span>
                  <span>Intermediate</span>
                </div>
                <div className="landing-hero-card-progress"><span /></div>
                <div style={{ fontSize: 10, color: 'var(--muted-foreground)', marginBottom: 16 }}>65% complete · 4 of 6 lessons</div>
                <div style={{ display: 'flex', gap: 6, alignItems: 'center', fontSize: 11 }}>
                  <Star size={12} style={{ color: 'var(--gold)' }} fill="currentColor" />
                  <b>4.9</b>
                  <span style={{ color: 'var(--muted-foreground)' }}>(4,823 learners)</span>
                </div>
              </div>
              <div className="landing-floating-badge">
                <strong>50+</strong>
                Expert courses
              </div>
              <div className="landing-floating-cert">
                <Award size={16} />
                Certificate earned!
              </div>
            </div>
      </section>

      {/* Stats bar */}
      <section className="landing-stats">
        <div className="landing-stats-inner">
          {[
            { value: '50+',    label: 'Expert courses' },
            { value: '10',     label: 'Categories' },
            { value: '5',      label: 'Expert instructors' },
            { value: 'Free',   label: 'Certificates included' },
          ].map(s => (
            <div key={s.label} className="landing-stat">
              <strong>{s.value}</strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Featured courses */}
      <section style={{ padding: '80px 28px', maxWidth: 1200, margin: '0 auto' }}>
        <div className="landing-section-label">HANDPICKED FOR YOU</div>
        <h2 style={{ fontFamily: "'Manrope',sans-serif", fontSize: 36, fontWeight: 800, letterSpacing: -1, marginBottom: 12 }}>
          Popular courses
        </h2>
        <p style={{ fontSize: 14, color: 'var(--muted-foreground)', lineHeight: 1.8, marginBottom: 40, maxWidth: 520 }}>
          From web development to design, data science to business — something for everyone.
        </p>
        <div className="course-grid">
          {featured.map(c => <CourseCard key={c.id} course={c} />)}
        </div>
        <div style={{ textAlign: 'center', marginTop: 36 }}>
          <Link to="/courses" className="btn" style={{ fontSize: 13, padding: '12px 28px' }}>
            View all 50 courses <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* How it works */}
      <section style={{ background: 'var(--secondary)', padding: '80px 28px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div className="landing-section-label">HOW IT WORKS</div>
          <h2 style={{ fontFamily: "'Manrope',sans-serif", fontSize: 36, fontWeight: 800, letterSpacing: -1, marginBottom: 12 }}>
            Three steps to your next skill
          </h2>
          <p style={{ fontSize: 14, color: 'var(--muted-foreground)', lineHeight: 1.8, marginBottom: 40, maxWidth: 520 }}>
            LearnHub makes it simple to find, learn, and certify — no subscriptions, no barriers.
          </p>
          <div className="landing-steps">
            {[
              { n: '01', title: 'Browse courses', body: 'Explore 50+ expert-led courses across 10 categories. Filter by level, topic, or rating to find the perfect fit.' },
              { n: '02', title: 'Enroll & learn', body: 'Sign up free and start learning instantly. Watch lessons, take notes, and track your progress at your own pace.' },
              { n: '03', title: 'Earn certificates', body: 'Complete every lesson and pass the quiz to earn your certificate. Download it as a PDF or share the verification link.' },
            ].map(s => (
              <div key={s.n} className="landing-step">
                <div className="landing-step-num">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ padding: '80px 28px', maxWidth: 1200, margin: '0 auto' }}>
        <div className="landing-section-label">WHAT LEARNERS SAY</div>
        <h2 style={{ fontFamily: "'Manrope',sans-serif", fontSize: 36, fontWeight: 800, letterSpacing: -1, marginBottom: 40 }}>
          Real people, real results
        </h2>
        <div className="landing-testimonials">
          {[
            {
              initials: 'AJ', name: 'Amara Johnson', role: 'Frontend Developer',
              text: 'LearnHub\'s React course took me from zero to building real apps in weeks. The projects are practical and the explanations are crystal clear. I landed my first dev job within two months.',
            },
            {
              initials: 'MP', name: 'Marcus Patel', role: 'Product Designer',
              text: 'The UI/UX and Figma courses are genuinely world-class. I redesigned our company\'s product using techniques from LearnHub and got promoted. Worth every minute.',
            },
            {
              initials: 'SK', name: 'Sofia Kim', role: 'Data Analyst',
              text: 'I went from knowing nothing about Python to running full data pipelines in three months. The certificates are a great way to show employers you mean business.',
            },
          ].map(t => (
            <div key={t.name} className="landing-testimonial">
              <div className="landing-testimonial-stars">★★★★★</div>
              <p>"{t.text}"</p>
              <div className="landing-testimonial-author">
                <div className="landing-testimonial-avatar">{t.initials}</div>
                <div>
                  <strong>{t.name}</strong>
                  <small>{t.role}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div className="landing-cta">
          <div className="landing-section-label" style={{ color: 'var(--lime)' }}>START TODAY, FOR FREE</div>
          <h2>Your next chapter is one click away.</h2>
          <p>
            Join thousands of learners building real skills on LearnHub.
            No credit card. No commitments. Just learning.
          </p>
          <div className="landing-cta-buttons">
            <Link to="/signup" className="btn" style={{ background: 'var(--lime)', color: 'var(--navy)', borderColor: 'var(--lime)', fontSize: 13, padding: '13px 28px' }}>
              Get started free <ArrowRight size={16} />
            </Link>
            <Link to="/courses" className="btn" style={{ background: 'transparent', color: 'var(--hero-text)', borderColor: 'color-mix(in oklch,var(--hero-text) 25%,transparent)', fontSize: 13, padding: '13px 28px' }}>
              Browse courses
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ borderTop: '1px solid var(--border)', padding: '32px 28px' }}>
        <div className="landing-footer" style={{ maxWidth: 1200 }}>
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
            <Link to="/login">Log in</Link>
            <Link to="/signup">Sign up</Link>
          </div>
          <small>© {new Date().getFullYear()} LearnHub. Keep your curiosity alive.</small>
        </div>
      </footer>
    </div>
  );
}
