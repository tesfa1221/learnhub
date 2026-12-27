import { createFileRoute, Link } from '@tanstack/react-router';
import { Check, GraduationCap, Zap } from 'lucide-react';
import { PublicNav } from '@/components/learnhub/PublicNav';
import { metadata } from '@/lib/learnhub-data';

export const Route = createFileRoute('/pricing')({
  head: () => metadata('Pricing'),
  component: Pricing,
});

type Tier = {
  name: string;
  price: string;
  per?: string;
  description: string;
  badge?: string;
  cta: string;
  ctaTo: '/signup' | '/courses';
  featured?: boolean;
  comingSoon?: boolean;
  features: string[];
};

const tiers: Tier[] = [
  {
    name: 'Free',
    price: '$0',
    description: 'Everything you need to learn, grow, and earn certificates. No credit card required.',
    cta: 'Get started free',
    ctaTo: '/signup',
    featured: true,
    badge: 'Most popular',
    features: [
      'Access all 50+ courses',
      'Self-paced learning',
      'Course certificates',
      'Progress tracking',
      'Quiz assessments',
      'Save courses for later',
      'Personalized recommendations',
      'Instructor and admin tools',
    ],
  },
  {
    name: 'Pro',
    price: '$12',
    per: '/month',
    description: 'Everything in Free, plus advanced features for serious learners. Coming soon.',
    cta: 'Join the waitlist',
    ctaTo: '/signup',
    comingSoon: true,
    features: [
      'Everything in Free',
      'Priority support',
      'Downloadable resources',
      'Offline access',
      'Advanced analytics',
      'Custom learning paths',
    ],
  },
  {
    name: 'Team',
    price: '$49',
    per: '/month',
    description: 'Skill up your whole team. Centralized progress, billing, and reporting. Coming soon.',
    cta: 'Contact sales',
    ctaTo: '/signup',
    comingSoon: true,
    features: [
      'Everything in Pro',
      'Up to 20 seats',
      'Team dashboard',
      'Group progress reports',
      'Custom branding',
      'Dedicated account manager',
    ],
  },
];

function Pricing() {
  return (
    <div className="public-page">
      <PublicNav />

      <div className="public-page-hero">
        <div className="landing-section-label" style={{ color: 'var(--lime)', display: 'flex', justifyContent: 'center' }}>PRICING</div>
        <h1>Simple, honest pricing.</h1>
        <p>
          Everything is currently free — no subscriptions, no paywalls, no catch.
          Pro and Team plans are coming soon for learners and organisations who want more.
        </p>
      </div>

      <div className="public-page-body">

        <div className="pricing-grid">
          {tiers.map(tier => (
            <div key={tier.name} className={`pricing-card ${tier.featured ? 'featured' : ''}`}>
              {tier.badge && <div className="pricing-badge">{tier.badge}</div>}
              <h3>{tier.name}</h3>
              <div className="pricing-price">
                {tier.price}
                {tier.per && <small>{tier.per}</small>}
              </div>
              <p className="pricing-desc">{tier.description}</p>
              <ul className="pricing-features">
                {tier.features.map(f => (
                  <li key={f}>
                    <Check size={14} />
                    {f}
                  </li>
                ))}
              </ul>
              {tier.comingSoon ? (
                <button className="btn" style={{ width: '100%', justifyContent: 'center', opacity: .6 }} disabled>
                  <Zap size={14} /> Coming soon
                </button>
              ) : (
                <Link to={tier.ctaTo} className="btn primary" style={{ width: '100%', justifyContent: 'center' }}>
                  {tier.cta}
                </Link>
              )}
            </div>
          ))}
        </div>

        {/* FAQ */}
        <section style={{ marginTop: 72, marginBottom: 72, maxWidth: 700 }}>
          <div className="landing-section-label">FAQ</div>
          <h2 style={{ fontFamily: "'Manrope',sans-serif", fontSize: 30, fontWeight: 800, letterSpacing: -1, marginBottom: 32 }}>
            Common questions
          </h2>
          {[
            { q: 'Is LearnHub really free?', a: 'Yes. All 50+ courses, certificates, progress tracking, and recommendations are completely free. No credit card required.' },
            { q: 'Will it always be free?', a: 'The Free plan will always exist. We plan to introduce optional Pro and Team plans for learners and organisations who want additional features, but we\'ll never move core learning features behind a paywall.' },
            { q: 'Are the certificates real?', a: 'LearnHub certificates are completion certificates that demonstrate you finished all lessons and passed the quiz. They\'re great for portfolios and showing employers your initiative.' },
            { q: 'Can I teach on LearnHub?', a: 'Yes. Create an Instructor account to build and publish courses. Instructor tools are part of the Free plan.' },
          ].map(item => (
            <div key={item.q} style={{ borderBottom: '1px solid var(--border)', paddingBottom: 20, marginBottom: 20 }}>
              <strong style={{ fontSize: 14, fontWeight: 600, display: 'block', marginBottom: 8 }}>{item.q}</strong>
              <p style={{ fontSize: 13, color: 'var(--muted-foreground)', lineHeight: 1.7, margin: 0 }}>{item.a}</p>
            </div>
          ))}
        </section>

        {/* CTA */}
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <h2 style={{ fontFamily: "'Manrope',sans-serif", fontSize: 32, fontWeight: 800, letterSpacing: -1, marginBottom: 16 }}>
            Start learning today, for free.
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
