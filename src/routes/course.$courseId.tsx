import { createFileRoute, Link } from '@tanstack/react-router';
import { useHub } from '@/components/learnhub/store';
import { Shell, PageHeading, SectionHeading, CourseCard, Empty } from '@/components/learnhub/shared';
import { PublicNav } from '@/components/learnhub/PublicNav';
import { metadata, categoryImages } from '@/lib/learnhub-data';
import { toast } from 'sonner';
import { BookOpen, Clock, Users, Star, Award, Play, CheckCircle2, ArrowRight, Heart, ShieldCheck } from 'lucide-react';

export const Route = createFileRoute('/course/$courseId')({
  head: () => metadata('Course details'),
  component: Details,
});

function CourseDetails() {
  const hub = useHub();
  const { courseId } = Route.useParams();
  const c = hub.courses.find(c => c.id === courseId && c.status === 'approved');

  if (!c) return null;

  const enrolled = hub.myEnrolled.includes(c.id);
  const isStudent = hub.user?.role === 'student';

  return (
    <>
      <PageHeading
        title="Your next learning adventure"
        description="Everything you need to take the next step."
        action={<Link to="/courses" className="btn">Back to courses</Link>}
      />
      <div className="detail-grid">
        <div className="detail-text">
          <img
            className="detail-cover"
            src={c.image}
            alt={`${c.category} illustration`}
            fetchPriority="high"
            onError={e => {
              const el = e.target as HTMLImageElement;
              const fb = categoryImages[c.category];
              if (fb && el.src !== fb) el.src = fb;
            }}
          />
          <span className="category-label">{c.category} · {c.difficulty}</span>
          <h1>{c.title}</h1>
          <p>{c.description}</p>
          <div className="detail-meta">
            <span><Star size={15} className="rating-star" fill="currentColor" />{c.rating} course rating</span>
            <span><Users size={15} />{c.students.toLocaleString()} learners</span>
            <span>With {c.instructor}</span>
          </div>
          <div className="panel curriculum">
            <h2>Your course curriculum</h2>
            <p className="results-count">{c.lessons.length} lessons · Practical, self-paced learning</p>
            {c.lessons.map((l, i) => (
              <div className="lesson-row" key={l.id}>
                <span className="lesson-index">{String(i + 1).padStart(2, '0')}</span>
                {hub.myCompleted.includes(l.id) ? <CheckCircle2 size={16} /> : <Play size={15} />}
                <span>{l.title}</span>
                <small>{l.duration} min</small>
              </div>
            ))}
          </div>
        </div>

        <aside className="panel enrollment-panel">
          <span className="eyebrow">INVEST IN YOURSELF</span>
          <h2>Knowledge opens doors.</h2>
          <p className="results-count" style={{ marginTop: 12 }}>Free learning. Lasting possibilities.</p>

          {/* Enroll CTA — depends on auth state */}
          {!hub.user ? (
            <Link to="/signup" className="btn primary">
              Sign up to enroll <ArrowRight size={16} />
            </Link>
          ) : isStudent ? (
            enrolled ? (
              <Link to="/learn/$courseId" params={{ courseId: c.id }} className="btn primary">
                Continue learning <ArrowRight size={16} />
              </Link>
            ) : (
              <button className="btn primary" onClick={() => void hub.enroll(c.id).catch(err => toast.error(err instanceof Error ? err.message : 'Enrollment failed.'))}>
                Enroll in course <ArrowRight size={16} />
              </button>
            )
          ) : (
            <Link to="/login" className="btn primary">Sign in as a student</Link>
          )}

          <div className="feature-list">
            <span><BookOpen size={17} />{c.lessons.length} focused lessons</span>
            <span><Clock size={17} />{c.duration} hours of learning</span>
            <span><Award size={17} />Certificate of completion</span>
            <span><ShieldCheck size={17} />Learn at your own pace</span>
          </div>

          {isStudent && (
            <button className="btn" onClick={() => void hub.favorite(c.id).catch(err => toast.error(err instanceof Error ? err.message : 'Could not update saved courses.'))}>
              <Heart size={15} />
              {hub.favorites.includes(c.id) ? 'Remove from saved' : 'Save for later'}
            </button>
          )}

          {enrolled && (
            <>
              <h3 style={{ fontSize: 12, marginTop: 20 }}>How's your learning experience?</h3>
              <div className="detail-rating">
                {[1, 2, 3, 4, 5].map(v => (
                  <button aria-label={`Rate ${v} stars`} key={v} onClick={() => void hub.rate(c.id, v).catch(err => toast.error(err instanceof Error ? err.message : 'Rating failed.'))}>
                    <Star size={24} fill={(hub.ratings[`${hub.user?.id}:${c.id}`] ?? 0) >= v ? 'currentColor' : 'none'} />
                  </button>
                ))}
              </div>
            </>
          )}
        </aside>
      </div>

      <section className="dashboard-section">
        <SectionHeading title="Keep your curiosity going" link="/courses" />
        <div className="course-grid">
          {hub.courses
            .filter(x => x.status === 'approved' && x.id !== c.id && x.category === c.category)
            .slice(0, 3)
            .map(x => <CourseCard key={x.id} course={x} />)}
        </div>
      </section>
    </>
  );
}

function Details() {
  const hub = useHub();
  const { courseId } = Route.useParams();
  const c = hub.courses.find(c => c.id === courseId && c.status === 'approved');

  if (!hub.ready) return null;

  if (!c) {
    // Guest fallback
    if (!hub.user) {
      return (
        <div className="public-page">
          <PublicNav />
          <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 28px' }}>
            <Empty title="This course isn't available" text="Explore the catalogue to find another course." />
          </div>
        </div>
      );
    }
    return (
      <Shell>
        <Empty title="This course isn't available" text="Explore the catalogue to find another course." />
      </Shell>
    );
  }

  if (!hub.user) {
    return (
      <div className="public-page">
        <PublicNav />
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 28px' }}>
          <CourseDetails />
        </div>
      </div>
    );
  }

  return (
    <Shell title="Course details">
      <CourseDetails />
    </Shell>
  );
}
