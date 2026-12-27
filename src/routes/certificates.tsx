import { createFileRoute, Link } from '@tanstack/react-router';
import { Award, GraduationCap, Printer, ShieldCheck } from 'lucide-react';
import { useHub } from '@/components/learnhub/store';
import { Shell, PageHeading, Empty, Access } from '@/components/learnhub/shared';
import { metadata, type Course } from '@/lib/learnhub-data';
import { API_ENABLED } from '@/lib/api-mode';

export const Route = createFileRoute('/certificates')({
  head: () => metadata('Certificates'),
  component: Certificates,
});

export function certificateCode(userId: string, courseId: string) {
  return `LH-${userId}-${courseId}`.toUpperCase();
}

function formatIssueDate(d: Date) {
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

function Certificates() {
  const hub = useHub();
  const today = formatIssueDate(new Date());

  // API mode renders the backend's issued certificate rows; client-only mode
  // derives them from the local completion + quiz-score state.
  const earned = API_ENABLED
    ? hub.certificates
        .map(cert => ({ code: cert.code, course: hub.courses.find(c => c.id === cert.courseId) }))
        .filter((entry): entry is { code: string; course: Course } => Boolean(entry.course))
    : hub.courses
        .filter(hub.certified)
        .map(c => ({ code: certificateCode(hub.user?.id ?? '', c.id), course: c }));

  return (
    <Access role="student">
      <Shell title="Certificates">
        <PageHeading
          title="Your effort, recognized."
          description="Complete every lesson and pass the course quiz to celebrate your achievement."
        />

        {earned.length ? (
          <>
            <div className="notice">
              Demo certificates recognize sample learning only. They are not accredited credentials,
              and verification lasts only within this session.
            </div>
            {earned.map(({ code, course }) => (
              <section key={course.id}>
                <div className="certificate">
                  <div className="brand"><GraduationCap />LearnHub.</div>
                  <Award size={48} />
                  <span className="eyebrow">A NEW CHAPTER, COMPLETED</span>
                  <h1>Certificate of Completion</h1>
                  <p>This is proudly presented to</p>
                  <div className="recipient">{hub.user?.name}</div>
                  <p>for successfully completing all lessons and the assessment for</p>
                  <h2>{course.title}</h2>
                  <p>With curiosity, dedication, and a commitment to lifelong learning.</p>
                  <div className="certificate-meta">
                    <span>Issued {today}</span>
                    <span>{code}</span>
                    <span>{course.instructor} · Instructor</span>
                  </div>
                </div>
                <div className="print-actions" style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
                  <button className="btn primary" onClick={() => window.print()}>
                    <Printer size={15} />Print / Save as PDF
                  </button>
                  <Link
                    to="/verify"
                    search={{ code }}
                    className="btn"
                  >
                    <ShieldCheck size={15} />Verify certificate
                  </Link>
                </div>
              </section>
            ))}
          </>
        ) : (
          <Empty
            title="Great things take a little effort"
            text="Your first certificate is one completed course away. Finish every lesson and pass its quiz to earn it."
          />
        )}
      </Shell>
    </Access>
  );
}
