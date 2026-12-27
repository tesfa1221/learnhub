import { createFileRoute, Link } from '@tanstack/react-router';
import { useState, Fragment } from 'react';
import { CheckCircle2, XCircle, Eye, ChevronDown, ChevronUp } from 'lucide-react';
import { useHub } from '@/components/learnhub/store';
import { Shell, PageHeading, Access } from '@/components/learnhub/shared';
import { metadata } from '@/lib/learnhub-data';

export const Route = createFileRoute('/admin')({
  head: () => metadata('Course approvals'),
  component: Admin,
});

function Admin() {
  const hub = useHub();
  const [reason, setReason] = useState<Record<string, string>>({});
  const [expanded, setExpanded] = useState<string | null>(null);

  const pending  = hub.courses.filter(c => c.status === 'pending');
  const all      = hub.courses;

  const stats = [
    { label: 'Total courses',   value: all.length },
    { label: 'Approved',        value: all.filter(c => c.status === 'approved').length },
    { label: 'Pending review',  value: pending.length },
    { label: 'Rejected',        value: all.filter(c => c.status === 'rejected').length },
  ];

  return (
    <Access role="administrator">
      <Shell title="Course approvals">
        <PageHeading
          title="Review submitted courses."
          description="Approve quality content for the catalogue or send it back with actionable feedback."
        />

        <div className="analytics-stats" style={{ marginBottom: 28 }}>
          {stats.map(s => (
            <div key={s.label} className="panel">
              <span>{s.label}</span>
              <strong>{s.value}</strong>
            </div>
          ))}
        </div>

        {pending.length > 0 && (
          <section style={{ marginBottom: 32 }}>
            <h2 style={{ fontSize: 16, marginBottom: 16, fontFamily: 'Manrope,sans-serif' }}>
              Pending review — {pending.length}
            </h2>
            <div className="panel" style={{ padding: 0, overflow: 'hidden' }}>
              <div className="table-scroll">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Course</th>
                      <th>Instructor</th>
                      <th>Category</th>
                      <th>Lessons</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pending.map(c => (
                      <Fragment key={c.id}>
                        <tr>
                          <td><strong>{c.title}</strong><small>{c.difficulty} · {c.duration}h</small></td>
                          <td>{c.instructor}</td>
                          <td>{c.category}</td>
                          <td>{c.lessons.length}</td>
                          <td>
                            <div className="row-actions">
                              <Link to="/course/$courseId" params={{ courseId: c.id }} className="btn" title="Preview course">
                                <Eye size={13} />
                              </Link>
                              <button
                                className="btn"
                                onClick={() => setExpanded(expanded === c.id ? null : c.id)}
                                title="Add rejection feedback"
                              >
                                {expanded === c.id ? <ChevronUp size={13} /> : <ChevronDown size={13} />} Feedback
                              </button>
                              <button
                                className="btn primary"
                                style={{ gap: 7 }}
                                onClick={() => void hub.approve(c.id, true, '')}
                              >
                                <CheckCircle2 size={13} />Approve
                              </button>
                            </div>
                          </td>
                        </tr>
                        {expanded === c.id && (
                          <tr>
                            <td colSpan={5} style={{ padding: '12px 16px' }}>
                              <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
                                <div className="field" style={{ flex: 1, marginBottom: 0 }}>
                                  <label>Rejection reason (required to reject)</label>
                                  <textarea
                                    style={{ minHeight: 70 }}
                                    value={reason[c.id] ?? ''}
                                    onChange={e => setReason(r => ({ ...r, [c.id]: e.target.value }))}
                                    placeholder="Describe what needs to change before this course can be approved…"
                                  />
                                </div>
                                <button
                                  className="btn"
                                  style={{ color: 'var(--destructive)', alignSelf: 'flex-end', flexShrink: 0 }}
                                  disabled={!reason[c.id]?.trim()}
                                  onClick={() => { hub.approve(c.id, false, reason[c.id] ?? ''); setExpanded(null); }}
                                >
                                  <XCircle size={13} />Reject
                                </button>
                              </div>
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {pending.length === 0 && (
          <div className="notice" style={{ marginBottom: 24 }}>
            No courses are waiting for review right now. Use the Instructor workspace to submit a new course.
          </div>
        )}

        <section>
          <h2 style={{ fontSize: 16, marginBottom: 16, fontFamily: 'Manrope,sans-serif' }}>
            All courses — {all.length}
          </h2>
          <div className="panel" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Course</th>
                    <th>Instructor</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Learners</th>
                    <th>Rating</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {all.map(c => (
                    <tr key={c.id}>
                      <td><strong>{c.title}</strong><small>{c.difficulty} · {c.duration}h</small></td>
                      <td>{c.instructor}</td>
                      <td>{c.category}</td>
                      <td><span className={`status ${c.status}`}>{c.status}</span></td>
                      <td>{c.students.toLocaleString()}</td>
                      <td>{c.rating > 0 ? c.rating.toFixed(1) : '—'}</td>
                      <td>
                        <div className="row-actions">
                          <Link to="/course/$courseId" params={{ courseId: c.id }} className="btn" title="View course">
                            <Eye size={13} />
                          </Link>
                          {c.status === 'approved' && (
                            <button
                              className="btn"
                              style={{ color: 'var(--destructive)' }}
                              onClick={() => void hub.approve(c.id, false, 'Revoked by administrator.')}
                            >
                              <XCircle size={13} />Revoke
                            </button>
                          )}
                          {(c.status === 'rejected' || c.status === 'pending') && (
                            <button className="btn primary" onClick={() => void hub.approve(c.id, true, '')}>
                              <CheckCircle2 size={13} />Approve
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </Shell>
    </Access>
  );
}
