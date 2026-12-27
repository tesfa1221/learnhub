import { createFileRoute, Link } from '@tanstack/react-router';
import { useState, useEffect } from 'react';
import { CheckCircle2, Play, ArrowLeft, ArrowRight, Save, BookOpen, ImageIcon } from 'lucide-react';
import { toast } from 'sonner';
import { useHub } from '@/components/learnhub/store';
import { Shell, PageHeading, Progress, Empty, Access } from '@/components/learnhub/shared';
import { metadata } from '@/lib/learnhub-data';
import { API_ENABLED } from '@/lib/api-mode';

export const Route = createFileRoute('/learn/$courseId')({
  validateSearch: (s: Record<string, unknown>): { lesson?: number } =>
    typeof s['lesson'] === 'number' ? { lesson: s['lesson'] } : {},
  head: () => metadata('Learning room'),
  component: LearningRoom,
});

function LearningRoom() {
  const hub = useHub();
  const { courseId } = Route.useParams();
  const { lesson: requested } = Route.useSearch();
  const navigate = Route.useNavigate();

  const c = hub.courses.find(x => x.id === courseId);
  const i = Math.max(
    0,
    Math.min(
      requested ?? (c?.lessons.findIndex(l => !hub.myCompleted.includes(l.id)) ?? 0),
      (c?.lessons.length ?? 1) - 1,
    ),
  );
  const l = c?.lessons[i];

  const noteKey = `${hub.user?.id}:${l?.id}`;
  const [note, setNote] = useState('');
  useEffect(() => setNote(hub.notes[noteKey] ?? ''), [noteKey, hub.notes]);
  // API mode hydrates this course's notes from the backend on first visit.
  useEffect(() => {
    if (API_ENABLED && c?.id) void hub.loadNotes(c.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [c?.id]);

  if (!hub.ready) return null;

  if (!c || !l) {
    return (
      <Shell>
        <Empty title="Lesson not found" text="Choose another course from My learning." />
      </Shell>
    );
  }

  if (!hub.myEnrolled.includes(c.id)) {
    return (
      <Shell>
        <Empty title="This classroom is waiting for you" text="Enroll in the course before starting its lessons." />
        <Link to="/course/$courseId" params={{ courseId: c.id }} className="btn primary">View course</Link>
      </Shell>
    );
  }

  const done = c.lessons.filter(x => hub.myCompleted.includes(x.id)).length;
  const progress = Math.round((done / c.lessons.length) * 100);

  function go(n: number) {
    void navigate({ to: '.', search: { lesson: n } });
  }

  return (
    <Access role="student">
      <Shell title="Learning room">
        <PageHeading
          eyebrow={c.category}
          title={c.title}
          description={`${done} of ${c.lessons.length} lessons completed · Keep going, you've got this.`}
          action={<Link to="/course/$courseId" params={{ courseId: c.id }} className="btn">Course details</Link>}
        />

        <div className="learning-layout">
          <div className="lesson-content">
            {/* Video — only rendered when the lesson has one */}
            {l.video ? (
              <>
                <iframe
                  key={l.id}
                  className="video-frame"
                  title={`Lesson video: ${l.title}`}
                  src={l.video}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </>
            ) : (
              <div
                className="panel"
                style={{
                  display: 'grid',
                  placeItems: 'center',
                  aspectRatio: '16/9',
                  borderRadius: 10,
                  color: 'var(--muted-foreground)',
                  fontSize: 12,
                  background: 'var(--secondary)',
                  textAlign: 'center',
                  padding: 20,
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <BookOpen size={16} /> This lesson is text-only — read the content below.
                </span>
              </div>
            )}

            {/* Optional lesson illustration */}
            {l.image && (
              <img
                src={l.image}
                alt={`Illustration for ${l.title}`}
                style={{ width: '100%', maxHeight: 340, objectFit: 'cover', borderRadius: 10, margin: '18px 0' }}
                onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
            )}

            <span className="eyebrow">LESSON {i + 1} · {l.duration} MINUTES</span>
            <h1>{l.title}</h1>
            <p>{l.content}</p>

            <div className="lesson-actions">
              <button className="btn" disabled={i === 0} onClick={() => go(i - 1)}>
                <ArrowLeft size={15} />Previous lesson
              </button>
              <button className="btn primary" disabled={hub.myCompleted.includes(l.id)} onClick={() => void hub.complete(c.id, l.id).catch(err => toast.error(err instanceof Error ? err.message : 'Completion failed.'))}>
                <CheckCircle2 size={15} />
                {hub.myCompleted.includes(l.id) ? 'Lesson completed' : 'Mark as completed'}
              </button>
              <button className="btn" disabled={i === c.lessons.length - 1} onClick={() => go(i + 1)}>
                Next lesson<ArrowRight size={15} />
              </button>
            </div>

            <div className="panel notes-panel">
              <h2>Your personal notes</h2>
              <textarea
                className="notes-editor"
                aria-label="Personal lesson notes"
                value={note}
                onChange={e => setNote(e.target.value)}
                placeholder="Capture an idea, a question, or something you want to remember..."
              />
              <button
                className="btn"
                onClick={() => {
                  hub.setNotes(v => ({ ...v, [noteKey]: note }));
                  toast.success('Notes saved.');
                }}
              >
                <Save size={15} />Save notes
              </button>
            </div>
          </div>

          <aside className="panel curriculum-sidebar" tabIndex={0}>
            <h2><BookOpen size={18} style={{ display: 'inline', marginRight: 6 }} />Course curriculum</h2>
            <p className="results-count">{progress}% complete</p>
            <Progress value={progress} />
            {c.lessons.map((x, n) => (
              <button
                className={`curriculum-button ${n === i ? 'current' : ''}`}
                key={x.id}
                onClick={() => go(n)}
              >
                {hub.myCompleted.includes(x.id) ? <CheckCircle2 size={16} /> : <Play size={15} />}
                <span>{x.title}</span>
                <small>{x.duration}m</small>
              </button>
            ))}
            <Link
              to="/quiz/$courseId"
              params={{ courseId: c.id }}
              className="btn primary"
              style={{ width: '100%', marginTop: 20 }}
            >
              Take the course quiz<ArrowRight size={14} />
            </Link>
            <small style={{ display: 'block', marginTop: 12, fontSize: 10, lineHeight: 1.7 }}>
              Complete all lessons and pass the quiz to earn your certificate.
            </small>
          </aside>
        </div>
      </Shell>
    </Access>
  );
}
