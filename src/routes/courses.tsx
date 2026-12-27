import { createFileRoute } from '@tanstack/react-router';
import { Search } from 'lucide-react';
import { useHub } from '@/components/learnhub/store';
import { Shell, PageHeading, CourseCard, Choice, Empty } from '@/components/learnhub/shared';
import { PublicNav } from '@/components/learnhub/PublicNav';
import { categories, metadata } from '@/lib/learnhub-data';

export const Route = createFileRoute('/courses')({
  validateSearch: (s: Record<string, unknown>): {
    q?: string; category?: string; difficulty?: string; sort?: string; rating?: string; page?: number
  } => ({
    ...(typeof s['q'] === 'string'          ? { q: s['q'] }                 : {}),
    ...(typeof s['category'] === 'string'   ? { category: s['category'] }   : {}),
    ...(typeof s['difficulty'] === 'string' ? { difficulty: s['difficulty'] }: {}),
    ...(typeof s['sort'] === 'string'       ? { sort: s['sort'] }           : {}),
    ...(typeof s['rating'] === 'string'     ? { rating: s['rating'] }       : {}),
    ...(typeof s['page'] === 'number'       ? { page: s['page'] }           : {}),
  }),
  head: () => metadata('Explore courses'),
  component: Catalogue,
});

function CatalogueInner() {
  const hub     = useHub();
  const search  = Route.useSearch();
  const navigate = Route.useNavigate();

  function set(key: 'q' | 'category' | 'difficulty' | 'sort' | 'rating', value: string) {
    void navigate({ to: '.', search: prev => ({ ...prev, [key]: value, page: 1 }), replace: true });
  }

  let courses = hub.courses.filter(c =>
    c.status === 'approved' &&
    (!search.q || `${c.title} ${c.description} ${c.instructor}`.toLowerCase().includes(search.q.toLowerCase())) &&
    (!search.category || search.category === 'All courses' || c.category === search.category) &&
    (!search.difficulty || search.difficulty === 'All levels' || c.difficulty === search.difficulty) &&
    c.rating >= Number(search.rating ?? 0),
  );

  courses = [...courses].sort((a, b) =>
    search.sort === 'Highest rated'  ? b.rating - a.rating :
    search.sort === 'Title A–Z'      ? a.title.localeCompare(b.title) :
    search.sort === 'Shortest first' ? a.duration - b.duration :
    b.students - a.students,
  );

  const max  = Math.max(1, Math.ceil(courses.length / 9));
  const page = Math.max(1, Math.min(search.page ?? 1, max));

  return (
    <>
      <PageHeading
        eyebrow="FOLLOW YOUR CURIOSITY"
        title="What will you learn next?"
        description="A new skill, a fresh perspective, a world of possibilities."
      />
      <div className="filter-bar">
        <div className="search-field">
          <Search size={17} />
          <input
            aria-label="Search courses"
            placeholder="Search courses, skills, or instructors..."
            value={search.q ?? ''}
            onChange={e => set('q', e.target.value)}
          />
        </div>
        <Choice label="Difficulty"      value={search.difficulty ?? 'All levels'}  onChange={v => set('difficulty', v)} options={['All levels', 'Beginner', 'Intermediate', 'Advanced']} />
        <Choice label="Minimum rating"  value={search.rating ?? '0'}               onChange={v => set('rating', v)}     options={['0', '4', '4.5', '4.8']} />
        <Choice label="Sort courses"    value={search.sort ?? 'Most popular'}      onChange={v => set('sort', v)}       options={['Most popular', 'Highest rated', 'Title A–Z', 'Shortest first']} />
      </div>
      <div className="category-chips">
        {['All courses', ...categories].map(c => (
          <button
            key={c}
            className={`chip ${(search.category ?? 'All courses') === c ? 'selected' : ''}`}
            onClick={() => set('category', c)}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="results-count">{courses.length} courses to spark your next chapter</p>
      {courses.length ? (
        <>
          <div className="course-grid">
            {courses.slice((page - 1) * 9, page * 9).map(c => <CourseCard course={c} key={c.id} />)}
          </div>
          <div className="pagination">
            <button className="btn" disabled={page === 1} onClick={() => void navigate({ to: '.', search: prev => ({ ...prev, page: page - 1 }) })}>Previous</button>
            <span className="btn">{page} / {max}</span>
            <button className="btn" disabled={page >= max} onClick={() => void navigate({ to: '.', search: prev => ({ ...prev, page: page + 1 }) })}>Next</button>
          </div>
        </>
      ) : (
        <>
          <Empty title="No courses found" text="Try another search, category, or difficulty level." />
          <button className="btn" onClick={() => void navigate({ to: '.', search: {} })}>Clear filters</button>
        </>
      )}
    </>
  );
}

function Catalogue() {
  const hub = useHub();

  if (!hub.ready) return null;

  // Guests see the public layout; authenticated users see the Shell sidebar
  if (!hub.user) {
    return (
      <div className="public-page">
        <PublicNav />
        <div style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 28px' }}>
          <CatalogueInner />
        </div>
      </div>
    );
  }

  return (
    <Shell title="Explore courses">
      <CatalogueInner />
    </Shell>
  );
}
