import { Link, useRouterState, useNavigate } from '@tanstack/react-router';
import { useState, type ReactNode } from 'react';
import {
  LayoutDashboard, Compass, BookOpen, Heart, ChartNoAxesCombined, Award,
  Settings, LogOut, GraduationCap, Search, Bell, ChevronDown, ArrowUpRight,
  Sparkles, Menu, X, Sun, Moon, Star, Clock, Play, ChevronRight, ShieldCheck,
  Users, SlidersHorizontal, HelpCircle, type LucideIcon,
} from 'lucide-react';
import { useHub } from './store';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import type { Course, Role } from '@/lib/learnhub-data';
import { categoryImages } from '@/lib/learnhub-data';
import { toast } from 'sonner';

export function Choice({
  value, onChange, options, label,
}: { value: string; onChange: (v: string) => void; options: string[]; label: string }) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger aria-label={label} className="choice"><SelectValue /></SelectTrigger>
      <SelectContent>
        {options.map(x => <SelectItem value={x} key={x}>{x}</SelectItem>)}
      </SelectContent>
    </Select>
  );
}

type NavEntry = [string, string, LucideIcon];

export function Shell({ children, title = 'Overview' }: { children: ReactNode; title?: string }) {
  const hub = useHub();
  const navigate = useNavigate();
  const [mobile, setMobile] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const [help, setHelp] = useState(false);
  const path = useRouterState({ select: s => s.location.pathname });

  const links: NavEntry[] =
    hub.user?.role === 'instructor'
      ? [
          ['/dashboard',  'Overview',      LayoutDashboard],
          ['/instructor', 'My courses',    BookOpen],
          ['/analytics',  'Analytics',     ChartNoAxesCombined],
        ]
      : hub.user?.role === 'administrator'
      ? [
          ['/dashboard',       'Overview',          LayoutDashboard],
          ['/admin',           'Course approvals',  ShieldCheck],
          ['/users',           'User management',   Users],
          ['/recommendations', 'Recommendations',   SlidersHorizontal],
          ['/analytics',       'Analytics',         ChartNoAxesCombined],
        ]
      : [
          ['/dashboard',    'Overview',       LayoutDashboard],
          ['/courses',      'Explore courses',Compass],
          ['/learning',     'My learning',    BookOpen],
          ['/saved',        'Saved courses',  Heart],
          ['/analytics',    'My analytics',   ChartNoAxesCombined],
          ['/certificates', 'Certificates',   Award],
        ];

  function handleLogout() {
    hub.logout();
    void navigate({ to: '/login' });
  }

  return (
    <div className="layout">
      <aside className={`sidebar ${mobile ? 'is-open' : ''}`}>
        <Link to="/" className="brand">
          <span className="brand-mark"><GraduationCap size={23} /></span>
          LearnHub<span className="brand-dot">.</span>
        </Link>
        <button className="mobile-close icon-button" aria-label="Close navigation" onClick={() => setMobile(false)}>
          <X />
        </button>

        <div className="workspace">
          <span className="workspace-icon"><BookOpen size={19} /></span>
          <div>
            <strong>Personal workspace</strong>
            <small>{hub.user?.role ?? 'Guest'} account</small>
          </div>
          <ChevronDown size={14} />
        </div>

        <span className="nav-label">WORKSPACE</span>
        <nav>
          {links.map(([to, label, Icon]) => (
            <Link
              key={to}
              to={to as '/dashboard'}
              className={`nav-item ${path === to ? 'active' : ''}`}
              onClick={() => setMobile(false)}
            >
              <Icon size={19} />
              <span>{label}</span>
              {label === 'My learning' && (
                <span className="nav-count">{hub.myEnrolled.length}</span>
              )}
            </Link>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="growth-card">
            <span className="growth-icon"><Sparkles size={20} /></span>
            <strong>A little every day.<br />A lot over time.</strong>
            <p>Your next chapter is one<br />lesson away.</p>
            <Link to="/courses">Discover something new <ArrowUpRight size={14} /></Link>
          </div>
          <button className="nav-item" onClick={() => setHelp(true)}>
            <HelpCircle size={19} />Help &amp; resources<ArrowUpRight size={15} />
          </button>
          <Link to="/settings" className={`nav-item ${path === '/settings' ? 'active' : ''}`}>
            <Settings size={19} />Settings
          </Link>
          <div className="sidebar-profile">
            <div className="avatar">
              {hub.user?.name.split(' ').map(x => x[0]).join('') ?? 'G'}
            </div>
            <div>
              <strong>{hub.user?.name ?? 'Guest'}</strong>
              <small>{hub.user?.role === 'student' ? 'Lifelong learner' : hub.user?.role ?? 'Welcome'}</small>
            </div>
            <button
              aria-label="Sign out"
              style={{ marginLeft: 'auto', background: 'transparent', border: 0, color: 'var(--muted-foreground)', cursor: 'pointer', display: 'grid', placeItems: 'center', padding: 4 }}
              onClick={handleLogout}
            >
              <LogOut size={17} />
            </button>
          </div>
        </div>
      </aside>

      {mobile && (
        <button className="nav-backdrop" aria-label="Dismiss navigation" onClick={() => setMobile(false)} />
      )}

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-title">
            <button className="icon-button mobile-menu" aria-label="Open navigation" onClick={() => setMobile(true)}>
              <Menu size={22} />
            </button>
            <span>Workspace</span>
            <ChevronRight size={13} />
            <strong>{title}</strong>
          </div>
          <Link to="/courses" className="global-search">
            <Search size={17} />
            <span>Search for something to learn...</span>
            <kbd>⌘ K</kbd>
          </Link>
          <div className="topbar-actions">
            <button className="icon-button" aria-label="Toggle colour theme" onClick={() => hub.setDark(v => !v)}>
              {hub.dark ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button className="icon-button notification-button" aria-label="Notifications" onClick={() => setNotifications(true)}>
              <Bell size={19} /><i />
            </button>
            <Link to="/settings" className="avatar small-avatar" aria-label="Account settings">
              {hub.user?.name.split(' ').map(x => x[0]).join('') ?? 'G'}
            </Link>
          </div>
        </header>

        <main className="main-content">
          {children}
          <footer className="page-footer">
            <span>© {new Date().getFullYear()} LearnHub. Keep your curiosity alive.</span>
          </footer>
        </main>
      </div>

      <Dialog open={notifications} onOpenChange={setNotifications}>
        <DialogContent>
          <DialogTitle>Your learning updates</DialogTitle>
          <DialogDescription>A little encouragement for your next chapter.</DialogDescription>
          <div className="notification">
            <Sparkles />
            <div>
              <strong>Your recommendations are ready</strong>
              <p>Discover courses chosen from your interests and similar learners.</p>
              <Link to="/courses" onClick={() => setNotifications(false)}>Explore courses →</Link>
            </div>
          </div>
          <div className="notification">
            <BookOpen />
            <div>
              <strong>Pick up where you left off</strong>
              <p>Your enrolled courses are waiting in My learning.</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={help} onOpenChange={setHelp}>
        <DialogContent>
          <DialogTitle>Make the most of LearnHub</DialogTitle>
          <DialogDescription>Your guide to learning on LearnHub.</DialogDescription>
          <p>
            Explore courses, enroll, complete every lesson, and pass the course quiz
            to earn a certificate. Save courses to revisit and leave ratings on enrolled courses.
          </p>
          <p style={{ marginTop: 12 }}>
            Instructors can create and manage courses. Administrators approve content, manage users,
            and tune the recommendation engine.
          </p>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function PageHeading({
  eyebrow, title, description, action,
}: { eyebrow?: string; title: string; description: string; action?: ReactNode }) {
  return (
    <div className="page-heading">
      <div>
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </div>
  );
}

export function SectionHeading({
  title, description, link, linkText = 'View all',
}: { title: string; description?: string; link?: '/courses' | '/learning' | '/analytics'; linkText?: string }) {
  return (
    <div className="section-heading">
      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {link && <Link to={link}>{linkText}<ArrowUpRight size={15} /></Link>}
    </div>
  );
}

export function Progress({ value }: { value: number }) {
  return (
    <div className="progress-track" role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}>
      <span style={{ width: `${value}%` }} />
    </div>
  );
}

export function CourseCard({ course, reason }: { course: Course; reason?: string }) {
  const hub = useHub();
  return (
    <article className="course-card">
      <Link to="/course/$courseId" params={{ courseId: course.id }} className="course-art">
        <img
          src={course.image}
          alt={`${course.category} course illustration`}
          loading="lazy"
          onError={e => {
            const el = e.target as HTMLImageElement;
            const fb = categoryImages[course.category];
            if (fb && el.src !== fb) el.src = fb;
          }}
        />
        <span className="difficulty">{course.difficulty}</span>
      </Link>
      <button
        className={`save-button ${hub.favorites.includes(course.id) ? 'saved' : ''}`}
        aria-label={`${hub.favorites.includes(course.id) ? 'Unsave' : 'Save'} ${course.title}`}
        disabled={hub.user?.role !== 'student'}
        onClick={() => void hub.favorite(course.id).catch(err => toast.error(err instanceof Error ? err.message : 'Could not update saved courses.'))}
      >
        <Heart size={16} fill={hub.favorites.includes(course.id) ? 'currentColor' : 'none'} />
      </button>
      <div className="course-card-body">
        <span className={`category-label ${course.category === 'UI/UX Design' ? 'design' : course.category === 'Data Science' ? 'data' : ''}`}>
          {course.category}
        </span>
        <Link to="/course/$courseId" params={{ courseId: course.id }}>
          <h3>{course.title}</h3>
        </Link>
        <p className="instructor-name">{course.instructor}</p>
        <div className="course-meta">
          <span>
            <Star size={13} className="rating-star" fill="currentColor" />
            <b>{course.rating}</b>
            <small>({course.students.toLocaleString()})</small>
          </span>
          <span><Clock size={13} />{course.duration} hours</span>
        </div>
      </div>
      {reason && (
        <div className="recommend-reason">
          <Sparkles size={13} /><span>{reason}</span>
        </div>
      )}
    </article>
  );
}

export function LearningCard({ course }: { course: Course }) {
  const hub = useHub();
  const done = course.lessons.filter(l => hub.myCompleted.includes(l.id)).length;
  const value = Math.round(done / course.lessons.length * 100);
  const lesson = course.lessons.find(l => !hub.myCompleted.includes(l.id)) ?? course.lessons[0];
  return (
    <article className="learning-card">
      <img src={course.image} alt={`${course.category} illustration`} />
      <div className="learning-card-content">
        <span className="category-label">{course.category}</span>
        <Link to="/course/$courseId" params={{ courseId: course.id }}><h3>{course.title}</h3></Link>
        <p>{lesson?.title}</p>
        <div className="learning-progress">
          <Progress value={value} />
          <b>{value}%</b>
        </div>
        <small>{done} of {course.lessons.length} lessons completed</small>
      </div>
      <Link
        to="/learn/$courseId"
        params={{ courseId: course.id }}
        className="resume-button"
        aria-label={`Continue ${course.title}`}
      >
        <Play size={15} fill="currentColor" />
      </Link>
    </article>
  );
}

export function Empty({ title, text }: { title: string; text: string }) {
  return (
    <div className="empty-state">
      <BookOpen size={35} />
      <h2>{title}</h2>
      <p>{text}</p>
      <Link to="/courses" className="btn primary">Explore courses <ArrowUpRight size={16} /></Link>
    </div>
  );
}

export function Access({ role, children }: { role?: Role; children: ReactNode }) {
  const hub = useHub();
  const navigate = useNavigate();

  if (!hub.ready) return null;

  if (!hub.user) {
    // Redirect to login instead of showing empty state
    void navigate({ to: '/login' });
    return null;
  }
  if (role && hub.user.role !== role) {
    return (
      <Shell>
        <Empty title="This workspace belongs to another role" text="Contact an administrator if you believe this is an error." />
      </Shell>
    );
  }
  return <>{children}</>;
}
