import { Link } from '@tanstack/react-router';
import { ArrowUpRight, ArrowRight, BookOpen, Clock, Award, Target, Sparkles, GraduationCap, TrendingUp } from 'lucide-react';
import { useHub } from './store';
import { Shell, PageHeading, SectionHeading, CourseCard, LearningCard } from './shared';
import { ActivityChart, Heatmap, Goals } from './charts';
import { recommend } from '@/lib/recommendations';

function formatDate(d: Date) {
  return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
}

export function Dashboard() {
  const hub = useHub();
  const user = hub.user;
  const today = formatDate(new Date());

  const enrolled  = hub.courses.filter(c => hub.myEnrolled.includes(c.id));
  const recs      = user
    ? recommend(user, hub.courses, hub.interactions, hub.myEnrolled, hub.weights.cf, hub.weights.cbf, 3)
    : [];
  const certs     = enrolled.filter(hub.certified).length;

  // Real learning hours: each completed lesson has a duration field (in minutes)
  const completedLessons = hub.courses
    .flatMap(c => c.lessons)
    .filter(l => hub.myCompleted.includes(l.id));
  const learningHours = (completedLessons.reduce((s, l) => s + l.duration, 0) / 60).toFixed(1);

  if (user?.role !== 'student') {
    const publishedCourses = hub.courses.filter(c => c.status === 'approved');
    const pendingCourses   = hub.courses.filter(c => c.status === 'pending');
    const myCourses        = hub.courses.filter(c => user?.role === 'instructor' ? c.instructorId === user.id : true);

    return (
      <Shell>
        <PageHeading
          title={`Welcome back, ${user?.name.split(' ')[0] ?? 'learner'} 👋`}
          description="A clear view of your learning community."
          action={<span className="date-label">{today}</span>}
        />
        <div className="hero-banner">
          <div>
            <span className="hero-eyebrow"><Sparkles size={14} />YOUR WORKSPACE, AT A GLANCE</span>
            <h2>Help great learning<br />happen.</h2>
            <p>Make an impact, one course at a time.</p>
            <Link
              to={user?.role === 'instructor' ? '/instructor' : '/admin'}
              className="btn lime"
            >
              Open {user?.role === 'instructor' ? 'course studio' : 'administration'}
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="hero-symbol"><GraduationCap size={118} /></div>
        </div>
        <div className="stats-grid">
          {([
            [BookOpen, 'Total courses',    hub.courses.length],
            [Target,   'Published courses', publishedCourses.length],
            [Clock,    'Pending review',    pendingCourses.length],
            [Award,    'Active learners',   hub.users.filter(u => u.role === 'student' && u.active).length],
          ] as const).map(([Icon, label, value]) => (
            <div className="stat-card" key={label}>
              <span className="stat-icon"><Icon size={19} /></span>
              <span>{label}</span>
              <strong>{value}</strong>
            </div>
          ))}
        </div>
        <div className="dashboard-bottom"><ActivityChart /><Heatmap /></div>
      </Shell>
    );
  }

  const stats = [
    { icon: BookOpen, label: 'Courses enrolled',  value: enrolled.length.toString(),  detail: 'Your learning journey',       color: 'mint'   },
    { icon: Clock,    label: 'Learning hours',     value: learningHours,               detail: 'Actual completed lesson time', color: 'purple' },
    { icon: Award,    label: 'Certificates earned',value: certs.toString().padStart(2, '0'), detail: 'Milestones worth celebrating', color: 'peach' },
    { icon: Target,   label: 'Lessons completed',  value: hub.myCompleted.length.toString(), detail: 'Keep the momentum going',  color: 'blue'   },
  ];

  return (
    <Shell>
      <PageHeading
        title={`Welcome back, ${user.name.split(' ')[0]} 👋`}
        description="A little progress every day adds up to something great."
        action={<span className="date-label">{today}</span>}
      />

      <section className="hero-banner">
        <div className="hero-copy">
          <span className="hero-eyebrow"><span className="tiny-dot" /> YOUR NEXT CHAPTER STARTS HERE</span>
          <h2>Big ambitions.<br />Small steps. <em>Real progress.</em></h2>
          <p>Build the skills for the future you imagine.<br />Let's make today a learning day.</p>
          <Link to="/courses" className="btn lime">Explore courses<ArrowUpRight size={17} /></Link>
        </div>
        <div className="hero-illustration" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <span className="floating-spark">✦</span>
          <span className="floating-spark second">✧</span>
          <div className="book book-back" />
          <div className="book book-front">
            <span className="book-emblem"><GraduationCap size={49} /></span>
            <span className="book-lines" />
            <b>never stop<br />learning.</b>
          </div>
          <div className="floating-pill"><TrendingUp size={16} /><span>A better you, every day</span></div>
        </div>
      </section>

      <div className="stats-grid">
        {stats.map(s => (
          <div className="stat-card" key={s.label}>
            <div className="stat-top">
              <span className={`stat-icon ${s.color}`}><s.icon size={18} /></span>
              <span className="stat-more">↗</span>
            </div>
            <span>{s.label}</span>
            <strong>{s.value}</strong>
            <small>{s.detail}</small>
          </div>
        ))}
      </div>

      <section className="dashboard-section">
        <SectionHeading title="Continue learning" description="Pick up where you left off. You're doing great." link="/learning" linkText="My learning" />
        <div className="learning-grid">
          {enrolled.slice(0, 2).map(c => <LearningCard key={c.id} course={c} />)}
        </div>
      </section>

      <section className="dashboard-section">
        <SectionHeading title="Made for your curious mind" description="Your interests. Your goals. Your next favourite course." link="/courses" linkText="Explore recommendations" />
        <div className="recommendation-label">
          <Sparkles size={13} />
          <span>Picked for you by our hybrid recommendation engine</span>
          <span className="personalized-tag">PERSONALIZED</span>
        </div>
        <div className="course-grid">
          {recs.map(r => <CourseCard key={r.course.id} course={r.course} reason={r.reason} />)}
        </div>
      </section>

      <section className="dashboard-bottom"><ActivityChart /><Goals /></section>
      <Heatmap />

      <div className="inspiration">
        <span>"</span>
        <div>
          Learning is not a race. It's a journey that's entirely yours.
          <small>KEEP SHOWING UP. YOUR FUTURE SELF WILL THANK YOU.</small>
        </div>
        <Sparkles size={24} />
      </div>
    </Shell>
  );
}
