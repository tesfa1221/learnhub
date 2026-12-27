import { createFileRoute, Link } from '@tanstack/react-router';
import { useState, useRef, Fragment } from 'react';
import {
  Plus, Pencil, Trash2, Eye, ChevronDown, ChevronUp,
  GripVertical, BookOpen, ArrowUp, ArrowDown, Image as ImageIcon, Video, X,
} from 'lucide-react';
import { toast } from 'sonner';
import { useHub } from '@/components/learnhub/store';
import { Shell, PageHeading, Access } from '@/components/learnhub/shared';
import { metadata, makeLessons, categories, categoryImages, type Course, type Question, type Lesson } from '@/lib/learnhub-data';
import { API_ENABLED } from '@/lib/api-mode';
import { learnhubApi } from '@/lib/learnhub-api';

const CLOUD_NOT_CONFIGURED = 'Cloud storage not configured — file kept for this session only.';

/** Uploads through the backend when API mode is on; returns null when the caller must fall back. */
async function uploadToCloud(file: File): Promise<string | null> {
  if (!API_ENABLED) return null;
  try {
    const res = await learnhubApi.uploadFile(file);
    toast.success(`"${file.name}" uploaded to cloud storage.`);
    return res.url;
  } catch (error) {
    const message = error instanceof Error ? error.message : '';
    toast.error(message === 'storage-not-configured' ? CLOUD_NOT_CONFIGURED : (message || 'Upload failed.'));
    return null;
  }
}

export const Route = createFileRoute('/instructor')({
  head: () => metadata('Course studio'),
  component: Instructor,
});

// ─── Blank helpers ─────────────────────────────────────────────────────────────
const blankQuestion = (): Question => ({ prompt: '', options: ['', '', '', ''], correct: 0 });

function blankLesson(courseId: string, index: number): Lesson {
  return {
    id: `${courseId}-${index}-${Date.now()}`,
    title: `Lesson ${index + 1}`,
    content: '',
    video: '',
    image: '',
    duration: 15,
  };
}

function blankCourse(instructorId: string, instructor: string): Course {
  const id = `course-${Date.now()}`;
  return {
    id,
    title: '',
    description: '',
    category: 'Web Development',
    tags: [],
    difficulty: 'Beginner',
    instructor,
    instructorId,
    image: categoryImages['Web Development'] ?? '',
    rating: 0,
    students: 0,
    duration: 4,
    status: 'draft',
    rejection: '',
    lessons: makeLessons(id, ['Introduction', 'Core concepts', 'Hands-on practice', 'Wrapping up']),
    questions: Array.from({ length: 5 }, blankQuestion),
    passing: 80,
  };
}

// ─── Question editor ───────────────────────────────────────────────────────────
function QuestionEditor({
  q, index, onChange, onRemove, canRemove,
}: {
  q: Question;
  index: number;
  onChange: (q: Question) => void;
  onRemove: () => void;
  canRemove: boolean;
}) {
  return (
    <div className="question-editor">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
        <strong style={{ fontSize: 12 }}>Question {index + 1}</strong>
        {canRemove && (
          <button type="button" className="btn" style={{ padding: '4px 8px', color: 'var(--destructive)' }} onClick={onRemove}>
            <Trash2 size={13} />
          </button>
        )}
      </div>
      <div className="field" style={{ marginBottom: 10 }}>
        <input
          value={q.prompt}
          onChange={e => onChange({ ...q, prompt: e.target.value })}
          placeholder="Enter the question prompt"
        />
      </div>
      {q.options.map((opt, i) => (
        <div key={i} className="option-edit">
          <input
            type="radio"
            name={`correct-${index}`}
            checked={q.correct === i}
            onChange={() => onChange({ ...q, correct: i })}
            title={`Mark option ${i + 1} as correct`}
          />
          <input
            type="text"
            value={opt}
            onChange={e => {
              const opts = [...q.options];
              opts[i] = e.target.value;
              onChange({ ...q, options: opts });
            }}
            placeholder={`Option ${i + 1}${q.correct === i ? ' ✓ correct' : ''}`}
          />
        </div>
      ))}
    </div>
  );
}

// ─── Lesson editor row ─────────────────────────────────────────────────────────
function LessonRow({
  lesson, index, total, onChange, onRemove, onMoveUp, onMoveDown,
}: {
  lesson: Lesson;
  index: number;
  total: number;
  onChange: (l: Lesson) => void;
  onRemove: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const videoRef = useRef<HTMLInputElement>(null);
  const imageRef = useRef<HTMLInputElement>(null);

  async function handleVideoFile(file: File) {
    const uploaded = await uploadToCloud(file);
    const url = uploaded ?? URL.createObjectURL(file);
    onChange({ ...lesson, video: url });
    toast.success(`Video "${file.name}" loaded (session only).`);
  }

  async function handleImageFile(file: File) {
    const uploaded = await uploadToCloud(file);
    if (uploaded) {
      onChange({ ...lesson, image: uploaded });
      return;
    }
    const reader = new FileReader();
    reader.onload = e => {
      if (typeof e.target?.result === 'string') {
        onChange({ ...lesson, image: e.target.result });
        toast.success(`Image "${file.name}" uploaded.`);
      }
    };
    reader.readAsDataURL(file);
  }

  return (
    <div style={{ border: '1px solid var(--border)', borderRadius: 8, marginBottom: 10, overflow: 'hidden' }}>
      {/* Row header */}
      <div className="lesson-builder-row" style={{ borderRadius: 0, border: 'none', margin: 0 }}>
        <GripVertical size={15} style={{ color: 'var(--muted-foreground)', flexShrink: 0 }} />
        <strong style={{ flex: 1, fontSize: 12 }}>{String(index + 1).padStart(2, '0')} · {lesson.title || <em style={{ fontWeight: 400, color: 'var(--muted-foreground)' }}>Untitled lesson</em>}</strong>
        <span style={{ fontSize: 10, color: 'var(--muted-foreground)' }}>{lesson.duration} min</span>
        <button type="button" title="Move up"    disabled={index === 0}         onClick={onMoveUp}><ArrowUp size={13} /></button>
        <button type="button" title="Move down"  disabled={index === total - 1} onClick={onMoveDown}><ArrowDown size={13} /></button>
        <button type="button" title={expanded ? 'Collapse' : 'Edit'} onClick={() => setExpanded(v => !v)}>
          {expanded ? <ChevronUp size={13} /> : <Pencil size={13} />}
        </button>
        <button type="button" title="Remove lesson" style={{ color: 'var(--destructive)' }} onClick={onRemove}><Trash2 size={14} /></button>
      </div>

      {/* Expanded editor */}
      {expanded && (
        <div style={{ padding: '14px 16px', background: 'var(--background)', borderTop: '1px solid var(--border)' }}>
          <div className="form-grid" style={{ marginBottom: 12 }}>
            <div className="field" style={{ margin: 0 }}>
              <label>Lesson title</label>
              <input value={lesson.title} onChange={e => onChange({ ...lesson, title: e.target.value })} placeholder="e.g. Introduction to React" />
            </div>
            <div className="field" style={{ margin: 0 }}>
              <label>Duration (minutes)</label>
              <input type="number" min={1} max={300} value={lesson.duration} onChange={e => onChange({ ...lesson, duration: Number(e.target.value) })} />
            </div>
          </div>

          <div className="field" style={{ marginBottom: 12 }}>
            <label>Lesson content</label>
            <textarea
              value={lesson.content}
              onChange={e => onChange({ ...lesson, content: e.target.value })}
              placeholder="Describe what students will learn in this lesson…"
              style={{ minHeight: 90 }}
            />
          </div>

          {/* Video section */}
          <div className="field" style={{ marginBottom: 0 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <Video size={14} /> Lesson video
            </label>
            <input
              value={lesson.video}
              onChange={e => onChange({ ...lesson, video: e.target.value })}
              placeholder="YouTube embed URL — e.g. https://www.youtube-nocookie.com/embed/VIDEO_ID"
            />
            <p className="field-hint" style={{ marginTop: 6 }}>
              Paste a YouTube embed URL, or upload a local video file (session only — replace with cloud storage in production).
            </p>
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <button
                type="button"
                className="btn"
                style={{ gap: 7 }}
                onClick={() => {
                  const url = prompt('Paste a YouTube video URL or embed URL:');
                  if (!url) return;
                  // Convert watch URL to embed URL
                  const embed = url
                    .replace('watch?v=', 'embed/')
                    .replace('youtu.be/', 'www.youtube-nocookie.com/embed/')
                    .replace('youtube.com/embed/', 'youtube-nocookie.com/embed/');
                  onChange({ ...lesson, video: embed.includes('embed') ? embed : url });
                  toast.success('Video URL set.');
                }}
              >
                <Video size={13} /> Set YouTube URL
              </button>
              <button
                type="button"
                className="btn"
                style={{ gap: 7 }}
                onClick={() => videoRef.current?.click()}
              >
                <Video size={13} /> Upload video file
              </button>
              {lesson.video && (
                <button type="button" className="btn" style={{ color: 'var(--destructive)', gap: 7 }} onClick={() => onChange({ ...lesson, video: '' })}>
                  <X size={13} /> Remove
                </button>
              )}
            </div>
            <input
              ref={videoRef}
              type="file"
              accept="video/*"
              style={{ display: 'none' }}
              onChange={e => { const f = e.target.files?.[0]; if (f) handleVideoFile(f); }}
            />
            {lesson.video && lesson.video.includes('embed') && (
              <div style={{ marginTop: 10, borderRadius: 8, overflow: 'hidden', aspectRatio: '16/9' }}>
                <iframe
                  src={lesson.video}
                  style={{ width: '100%', height: '100%', border: 0 }}
                  title="Lesson video preview"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            )}
          </div>

          {/* Lesson image section */}
          <div className="field" style={{ marginBottom: 0, marginTop: 16 }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <ImageIcon size={14} /> Lesson image (optional)
            </label>
            <input
              value={lesson.image}
              onChange={e => onChange({ ...lesson, image: e.target.value })}
              placeholder="https://images.unsplash.com/… — shown above the lesson content"
            />
            <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
              <button type="button" className="btn" style={{ gap: 7 }} onClick={() => imageRef.current?.click()}>
                <ImageIcon size={13} /> Upload image
              </button>
              {lesson.image && (
                <button type="button" className="btn" style={{ color: 'var(--destructive)', gap: 7 }} onClick={() => onChange({ ...lesson, image: '' })}>
                  <X size={13} /> Remove
                </button>
              )}
            </div>
            <input
              ref={imageRef}
              type="file"
              accept="image/*"
              style={{ display: 'none' }}
              onChange={e => { const f = e.target.files?.[0]; if (f) handleImageFile(f); }}
            />
            {lesson.image && (
              <img
                src={lesson.image}
                alt="Lesson illustration"
                style={{ marginTop: 10, width: '100%', maxHeight: 180, objectFit: 'cover', borderRadius: 8 }}
                onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Course editor ─────────────────────────────────────────────────────────────
function CourseEditor({
  course, onSave, onCancel,
}: {
  course: Course;
  onSave: (c: Course) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState<Course>(course);
  const [tab, setTab]     = useState<'details' | 'lessons' | 'quiz'>('details');
  const [newTitle, setNewTitle] = useState('');
  const imageInputRef = useRef<HTMLInputElement>(null);

  function set<K extends keyof Course>(key: K, value: Course[K]) {
    setDraft(d => ({ ...d, [key]: value }));
  }

  function handleCategoryChange(cat: string) {
    set('category', cat);
    if (!draft.image || Object.values(categoryImages).includes(draft.image)) {
      set('image', categoryImages[cat] ?? draft.image);
    }
  }

  async function handleCoverFile(file: File) {
    const uploaded = await uploadToCloud(file);
    if (uploaded) {
      set('image', uploaded);
      return;
    }
    const reader = new FileReader();
    reader.onload = e => {
      if (typeof e.target?.result === 'string') {
        set('image', e.target.result);
        toast.success(`Cover image "${file.name}" uploaded.`);
      }
    };
    reader.readAsDataURL(file);
  }

  function moveLesson(index: number, dir: -1 | 1) {
    const lessons = [...draft.lessons];
    const target  = index + dir;
    if (target < 0 || target >= lessons.length) return;
    [lessons[index], lessons[target]] = [lessons[target]!, lessons[index]!];
    set('lessons', lessons);
  }

  function addLesson() {
    const title = newTitle.trim() || `Lesson ${draft.lessons.length + 1}`;
    const lesson = blankLesson(draft.id, draft.lessons.length);
    set('lessons', [...draft.lessons, { ...lesson, title }]);
    setNewTitle('');
  }

  function updateLesson(index: number, updated: Lesson) {
    const lessons = [...draft.lessons];
    lessons[index] = updated;
    set('lessons', lessons);
  }

  function removeLesson(index: number) {
    set('lessons', draft.lessons.filter((_, n) => n !== index));
  }

  function addQuestion() {
    set('questions', [...draft.questions, blankQuestion()]);
  }

  function updateQuestion(index: number, updated: Question) {
    const qs = [...draft.questions];
    qs[index] = updated;
    set('questions', qs);
  }

  function removeQuestion(index: number) {
    if (draft.questions.length <= 1) { toast.error('Keep at least one question.'); return; }
    set('questions', draft.questions.filter((_, n) => n !== index));
  }

  function submit(e: React.FormEvent): void {
    e.preventDefault();
    if (!draft.title.trim())       { toast.error('Course title is required.');        return; }
    if (!draft.description.trim()) { toast.error('Course description is required.');  return; }
    if (draft.lessons.length === 0){ toast.error('Add at least one lesson.');         return; }
    if (draft.questions.length === 0){ toast.error('Add at least one quiz question.'); return; }
    if (draft.questions.some(q => !q.prompt.trim() || q.options.some(o => !o.trim()))) {
      toast.error('Complete all quiz questions and their options.');
      return;
    }
    onSave({ ...draft, status: 'pending', tags: [draft.category, draft.difficulty] });
  }

  return (
    <form onSubmit={submit} style={{ marginTop: 20 }}>
      {/* Tab bar */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 22, borderBottom: '1px solid var(--border)', paddingBottom: 14, flexWrap: 'wrap' }}>
        {(['details', 'lessons', 'quiz'] as const).map(t => (
          <button key={t} type="button" className={`btn ${tab === t ? 'primary' : ''}`} onClick={() => setTab(t)} style={{ textTransform: 'capitalize' }}>
            {t}{t === 'lessons' ? ` (${draft.lessons.length})` : t === 'quiz' ? ` (${draft.questions.length}Q)` : ''}
          </button>
        ))}
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 8 }}>
          <button type="button" className="btn" onClick={onCancel}>Cancel</button>
          <button type="submit" className="btn primary">Submit for review</button>
        </div>
      </div>

      {/* ── Details tab ── */}
      {tab === 'details' && (
        <div className="builder-grid">
          <div>
            <div className="field">
              <label>Course title *</label>
              <input required value={draft.title} onChange={e => set('title', e.target.value)} placeholder="e.g. Advanced React Patterns" />
            </div>
            <div className="field">
              <label>Description *</label>
              <textarea required value={draft.description} onChange={e => set('description', e.target.value)} placeholder="What will students learn?" />
            </div>
            <div className="form-grid">
              <div className="field">
                <label>Category</label>
                <select
                  style={{ border: '1px solid var(--border)', borderRadius: 7, padding: '11px 13px', background: 'var(--card)', color: 'var(--foreground)', fontSize: 12, width: '100%' }}
                  value={draft.category}
                  onChange={e => handleCategoryChange(e.target.value)}
                >
                  {categories.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="field">
                <label>Difficulty</label>
                <select
                  style={{ border: '1px solid var(--border)', borderRadius: 7, padding: '11px 13px', background: 'var(--card)', color: 'var(--foreground)', fontSize: 12, width: '100%' }}
                  value={draft.difficulty}
                  onChange={e => set('difficulty', e.target.value)}
                >
                  {['Beginner', 'Intermediate', 'Advanced'].map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
            </div>
            <div className="form-grid">
              <div className="field">
                <label>Duration (hours)</label>
                <input type="number" min={1} max={99} value={draft.duration} onChange={e => set('duration', Number(e.target.value))} />
              </div>
              <div className="field">
                <label>Passing score (%)</label>
                <input type="number" min={1} max={100} value={draft.passing} onChange={e => set('passing', Number(e.target.value))} />
              </div>
            </div>

            {/* Cover image */}
            <div className="field">
              <label style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <ImageIcon size={14} /> Cover image
              </label>
              <input
                value={draft.image}
                onChange={e => set('image', e.target.value)}
                placeholder="https://images.unsplash.com/…"
              />
              <p className="field-hint" style={{ marginTop: 6 }}>Paste an image URL, or upload a file. Category images are set automatically.</p>
              <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                <button type="button" className="btn" style={{ gap: 7 }} onClick={() => imageInputRef.current?.click()}>
                  <ImageIcon size={13} /> Upload image
                </button>
              </div>
              <input
                ref={imageInputRef}
                type="file"
                accept="image/*"
                style={{ display: 'none' }}
                onChange={e => { const f = e.target.files?.[0]; if (f) handleCoverFile(f); }}
              />
            </div>
          </div>

          {/* Preview */}
          <div className="panel" style={{ height: 'fit-content' }}>
            <h2 style={{ fontSize: 15, marginBottom: 12 }}>Preview</h2>
            {draft.image && (
              <img
                src={draft.image}
                alt="Course cover"
                style={{ width: '100%', height: 150, objectFit: 'cover', borderRadius: 8, marginBottom: 12 }}
                onError={e => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
            )}
            {draft.title
              ? <h3 style={{ fontSize: 14, marginBottom: 8 }}>{draft.title}</h3>
              : <p style={{ color: 'var(--muted-foreground)', fontSize: 12 }}>Enter a title to preview.</p>
            }
            {draft.description && (
              <p style={{ fontSize: 12, color: 'var(--muted-foreground)', lineHeight: 1.7 }}>{draft.description}</p>
            )}
            <div style={{ display: 'flex', gap: 8, marginTop: 14, flexWrap: 'wrap' }}>
              {draft.category  && <span className="status approved">{draft.category}</span>}
              {draft.difficulty && <span className="status">{draft.difficulty}</span>}
              {draft.duration > 0 && <span className="status">{draft.duration}h</span>}
            </div>
          </div>
        </div>
      )}

      {/* ── Lessons tab ── */}
      {tab === 'lessons' && (
        <div>
          <p className="results-count" style={{ marginBottom: 16 }}>
            {draft.lessons.length} lesson{draft.lessons.length !== 1 ? 's' : ''} · Click the pencil icon to edit content and video
          </p>
          {draft.lessons.map((l, i) => (
            <LessonRow
              key={l.id}
              lesson={l}
              index={i}
              total={draft.lessons.length}
              onChange={updated => updateLesson(i, updated)}
              onRemove={() => removeLesson(i)}
              onMoveUp={() => moveLesson(i, -1)}
              onMoveDown={() => moveLesson(i, 1)}
            />
          ))}
          <div style={{ display: 'flex', gap: 8, marginTop: 14 }}>
            <input
              style={{ flex: 1, border: '1px solid var(--border)', borderRadius: 7, padding: '10px 13px', background: 'var(--card)', fontSize: 12, color: 'var(--foreground)' }}
              value={newTitle}
              onChange={e => setNewTitle(e.target.value)}
              onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); addLesson(); } }}
              placeholder="New lesson title…"
            />
            <button type="button" className="btn" onClick={addLesson}><Plus size={14} />Add lesson</button>
          </div>
        </div>
      )}

      {/* ── Quiz tab ── */}
      {tab === 'quiz' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <div>
              <p className="results-count" style={{ margin: 0 }}>
                {draft.questions.length} question{draft.questions.length !== 1 ? 's' : ''} · minimum 1, recommended 5–10
              </p>
              <p className="field-hint" style={{ margin: '4px 0 0' }}>
                Mark the correct answer with the radio button. Add as many questions as you need.
              </p>
            </div>
            <button type="button" className="btn primary" style={{ gap: 7 }} onClick={addQuestion}>
              <Plus size={13} />Add question
            </button>
          </div>
          {draft.questions.map((q, i) => (
            <QuestionEditor
              key={i}
              q={q}
              index={i}
              onChange={updated => updateQuestion(i, updated)}
              onRemove={() => removeQuestion(i)}
              canRemove={draft.questions.length > 1}
            />
          ))}
          <button type="button" className="btn" style={{ marginTop: 8, gap: 7 }} onClick={addQuestion}>
            <Plus size={13} />Add another question
          </button>
        </div>
      )}
    </form>
  );
}

// ─── Instructor page ───────────────────────────────────────────────────────────
function Instructor() {
  const hub = useHub();
  const myCourses = hub.courses.filter(c => c.instructorId === hub.user?.id);
  const [editing, setEditing] = useState<Course | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  const stats = [
    { label: 'Published',      value: myCourses.filter(c => c.status === 'approved').length },
    { label: 'Pending review', value: myCourses.filter(c => c.status === 'pending').length },
    { label: 'Drafts',         value: myCourses.filter(c => c.status === 'draft').length },
    { label: 'Total learners', value: myCourses.reduce((s, c) => s + c.students, 0).toLocaleString() },
  ];

  function handleSave(c: Course) {
    void hub.saveCourse(c)
      .then(() => setEditing(null))
      .catch(err => toast.error(err instanceof Error ? err.message : 'Course could not be saved.'));
  }

  return (
    <Access role="instructor">
      <Shell title="My courses">
        <PageHeading
          title="Your course studio."
          description="Create, edit, and manage your courses. Submissions go to the administrator for review before publishing."
          action={
            <button className="btn primary" onClick={() => setEditing(blankCourse(hub.user!.id, hub.user!.name))}>
              <Plus size={15} />New course
            </button>
          }
        />

        <div className="analytics-stats" style={{ marginBottom: 24 }}>
          {stats.map(s => (
            <div key={s.label} className="panel">
              <span>{s.label}</span>
              <strong>{s.value}</strong>
            </div>
          ))}
        </div>

        {editing && (
          <div className="panel" style={{ marginBottom: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: 17 }}>{editing.title ? `Editing: ${editing.title}` : 'New course'}</h2>
              <button className="btn" onClick={() => setEditing(null)}>Discard</button>
            </div>
            <CourseEditor course={editing} onSave={handleSave} onCancel={() => setEditing(null)} />
          </div>
        )}

        {myCourses.length === 0 && !editing ? (
          <div className="empty-state">
            <BookOpen size={35} />
            <h2>Your first course is waiting</h2>
            <p>Hit "New course" to start building. Your submission will go to the administrator for approval before it appears in the catalogue.</p>
          </div>
        ) : (
          <div className="panel" style={{ padding: 0, overflow: 'hidden' }}>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Course</th>
                    <th>Category</th>
                    <th>Status</th>
                    <th>Lessons</th>
                    <th>Questions</th>
                    <th>Students</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {myCourses.map(c => (
                    <Fragment key={c.id}>
                      <tr>
                        <td>
                          {c.image && (
                            <img
                              src={c.image}
                              alt=""
                              style={{ width: 36, height: 28, objectFit: 'cover', borderRadius: 4, marginRight: 8, verticalAlign: 'middle', display: 'inline' }}
                              onError={e => {
                                const el = e.target as HTMLImageElement;
                                const fb = categoryImages[c.category];
                                if (fb && el.src !== fb) el.src = fb;
                                else el.style.display = 'none';
                              }}
                            />
                          )}
                          <strong>{c.title}</strong>
                          <small>{c.difficulty} · {c.duration}h</small>
                        </td>
                        <td>{c.category}</td>
                        <td><span className={`status ${c.status}`}>{c.status}</span></td>
                        <td>{c.lessons.length}</td>
                        <td>{c.questions.length}</td>
                        <td>{c.students.toLocaleString()}</td>
                        <td>
                          <div className="row-actions">
                            {c.status === 'approved' && (
                              <Link to="/course/$courseId" params={{ courseId: c.id }} className="btn" title="Preview">
                                <Eye size={13} />
                              </Link>
                            )}
                            <button className="btn" title="Edit" onClick={() => setEditing(c)}>
                              <Pencil size={13} />
                            </button>
                            <button
                              className="btn"
                              title="Delete"
                              style={{ color: 'var(--destructive)' }}
                              onClick={() => { if (confirm(`Delete "${c.title}"?`)) void hub.removeCourse(c.id).catch(err => toast.error(err instanceof Error ? err.message : 'Course could not be deleted.')); }}
                            >
                              <Trash2 size={13} />
                            </button>
                            {c.status === 'rejected' && (
                              <button className="btn" title="See feedback" onClick={() => setExpanded(expanded === c.id ? null : c.id)}>
                                {expanded === c.id ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                      {c.status === 'rejected' && expanded === c.id && (
                        <tr>
                          <td colSpan={7}>
                            <div className="notice" style={{ margin: 0 }}>
                              <strong>Reviewer feedback:</strong> {c.rejection}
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
        )}
      </Shell>
    </Access>
  );
}
