import { describe, it, expect } from 'vitest';
import {
  cosine, validateWeights, recommend, evaluate, canCertify, gradeQuiz, metrics,
  type Vector,
} from '@/lib/recommendations';
import { initialUsers, initialCourses, initialInteractions, courseImages } from '@/lib/learnhub-data';

// ─── cosine similarity ─────────────────────────────────────────────────────────
describe('cosine similarity', () => {
  it('returns 1 for identical vectors', () => {
    const v: Vector = { a: 1, b: 2, c: 3 };
    expect(cosine(v, v)).toBeCloseTo(1);
  });

  it('returns 0 for orthogonal vectors', () => {
    expect(cosine({ a: 1 }, { b: 1 })).toBe(0);
  });

  it('returns 0 for empty vectors (no division by zero)', () => {
    expect(cosine({}, {})).toBe(0);
  });

  it('is symmetric', () => {
    const a: Vector = { x: 3, y: 2 };
    const b: Vector = { x: 1, y: 4 };
    expect(cosine(a, b)).toBeCloseTo(cosine(b, a));
  });
});

// ─── validateWeights ──────────────────────────────────────────────────────────
describe('validateWeights', () => {
  it('accepts 0.6 / 0.4', () => expect(validateWeights(0.6, 0.4)).toBe(true));
  it('accepts 1.0 / 0.0', () => expect(validateWeights(1.0, 0.0)).toBe(true));
  it('accepts 0.0 / 1.0', () => expect(validateWeights(0.0, 1.0)).toBe(true));
  it('rejects values that sum to more than 1', () => expect(validateWeights(0.7, 0.4)).toBe(false));
  it('rejects negative weights', () => expect(validateWeights(-0.1, 1.1)).toBe(false));
  it('rejects NaN', () => expect(validateWeights(NaN, 1)).toBe(false));
});

// ─── gradeQuiz ────────────────────────────────────────────────────────────────
describe('gradeQuiz', () => {
  it('returns 100 for all correct answers', () => {
    expect(gradeQuiz([0, 1, 2, 3, 0], [0, 1, 2, 3, 0])).toBe(100);
  });

  it('returns 0 for all wrong answers', () => {
    expect(gradeQuiz([0, 1, 2, 3, 0], [1, 2, 3, 0, 1])).toBe(0);
  });

  it('returns 60 for 3 of 5 correct', () => {
    expect(gradeQuiz([0, 1, 2, 3, 0], [0, 1, 2, 0, 1])).toBe(60);
  });

  it('scales to any question count', () => {
    expect(gradeQuiz([0, 0, 0], [0, 1, 1])).toBe(33);   // 1/3 rounded
    expect(gradeQuiz([0, 0], [0, 0])).toBe(100);        // 2/2
    expect(gradeQuiz([1], [0])).toBe(0);                // 0/1
  });

  it('returns 0 for mismatched array lengths', () => {
    expect(gradeQuiz([0, 1, 2], [0, 1, 2, 3, 0])).toBe(0);
  });
});

// ─── canCertify ───────────────────────────────────────────────────────────────
describe('canCertify', () => {
  it('certifies when all lessons done and score >= passing', () => {
    expect(canCertify(['l1', 'l2'], ['l1', 'l2'], 80, 80)).toBe(true);
  });

  it('refuses when a lesson is missing', () => {
    expect(canCertify(['l1', 'l2'], ['l1'], 100, 80)).toBe(false);
  });

  it('refuses when score is below passing', () => {
    expect(canCertify(['l1', 'l2'], ['l1', 'l2'], 60, 80)).toBe(false);
  });

  it('refuses for empty lesson list', () => {
    expect(canCertify([], [], 100, 80)).toBe(false);
  });
});

// ─── metrics (Precision@K, Recall@K, F1) ─────────────────────────────────────
describe('metrics', () => {
  it('calculates perfect precision and recall when hit', () => {
    const r = metrics(['react', 'python', 'ux'], ['react'], 3);
    expect(r.precision).toBeCloseTo(1 / 3);
    expect(r.recall).toBeCloseTo(1);
    expect(r.f1).toBeGreaterThan(0);
  });

  it('returns zeros when no hits', () => {
    const r = metrics(['react', 'python', 'ux'], ['javascript'], 3);
    expect(r.precision).toBe(0);
    expect(r.recall).toBe(0);
    expect(r.f1).toBe(0);
  });

  it('handles empty actual list safely', () => {
    const r = metrics(['react'], [], 3);
    expect(r.recall).toBe(0);
  });
});

// ─── recommend ────────────────────────────────────────────────────────────────
describe('recommend', () => {
  const student = initialUsers.find(u => u.id === 'student')!;
  const coldUser = initialUsers.find(u => u.id === 'cold-1')!;
  const adminUser = initialUsers.find(u => u.role === 'administrator')!;

  it('returns an array for a student with interactions', () => {
    const recs = recommend(student, initialCourses, initialInteractions, ['react', 'ux', 'python']);
    expect(Array.isArray(recs)).toBe(true);
    expect(recs.length).toBeGreaterThan(0);
  });

  it('excludes already-enrolled courses', () => {
    const enrolled = ['react', 'ux', 'python'];
    const recs = recommend(student, initialCourses, initialInteractions, enrolled);
    const ids = recs.map(r => r.course.id);
    enrolled.forEach(id => expect(ids).not.toContain(id));
  });

  it('excludes non-approved courses', () => {
    const recs = recommend(student, initialCourses, initialInteractions, []);
    recs.forEach(r => expect(r.course.status).toBe('approved'));
  });

  it('uses cold-start (CBF) for users with <3 interactions', () => {
    const recs = recommend(coldUser, initialCourses, initialInteractions, []);
    expect(recs.length).toBeGreaterThan(0);
    // cold-start results should reference content-based or popular method
    recs.forEach(r => expect(['content', 'popular']).toContain(r.method));
  });

  it('uses hybrid mode for users with ≥3 interactions', () => {
    const recs = recommend(student, initialCourses, initialInteractions, ['react', 'ux', 'python']);
    const hybridResults = recs.filter(r => r.method === 'hybrid');
    expect(hybridResults.length).toBeGreaterThan(0);
  });

  it('returns empty array for non-student users', () => {
    const recs = recommend(adminUser, initialCourses, initialInteractions, []);
    expect(recs).toEqual([]);
  });

  it('returns empty array for inactive users', () => {
    const inactiveUser = { ...student, active: false };
    const recs = recommend(inactiveUser, initialCourses, initialInteractions, []);
    expect(recs).toEqual([]);
  });

  it('throws for invalid weights', () => {
    expect(() => recommend(student, initialCourses, initialInteractions, [], 0.7, 0.7)).toThrow();
  });

  it('provides a reason string for every recommendation', () => {
    const recs = recommend(student, initialCourses, initialInteractions, ['react', 'ux', 'python']);
    recs.forEach(r => expect(typeof r.reason).toBe('string'));
  });
});

// ─── evaluate ─────────────────────────────────────────────────────────────────
describe('evaluate', () => {
  it('returns results for all 6 algorithm variants', () => {
    const results = evaluate(initialUsers, initialCourses, initialInteractions);
    expect(results.length).toBe(6);
  });

  it('every result has a name, precision, recall, f1, and samples', () => {
    const results = evaluate(initialUsers, initialCourses, initialInteractions);
    results.forEach(r => {
      expect(typeof r.name).toBe('string');
      expect(r.precision).toBeGreaterThanOrEqual(0);
      expect(r.recall).toBeGreaterThanOrEqual(0);
      expect(r.f1).toBeGreaterThanOrEqual(0);
      expect(r.samples).toBeGreaterThanOrEqual(0);
    });
  });

  it('reports actual sample counts > 0 with the richer dataset', () => {
    const results = evaluate(initialUsers, initialCourses, initialInteractions);
    const totalSamples = results.reduce((s, r) => s + r.samples, 0);
    expect(totalSamples).toBeGreaterThan(0);
  });

  it('F1 score is consistent with precision and recall', () => {
    const results = evaluate(initialUsers, initialCourses, initialInteractions);
    results.forEach(r => {
      if (r.precision + r.recall > 0) {
        const expected = 2 * r.precision * r.recall / (r.precision + r.recall);
        expect(r.f1).toBeCloseTo(expected, 5);
      } else {
        expect(r.f1).toBe(0);
      }
    });
  });
});

// ─── seed data quality ────────────────────────────────────────────────────────
describe('seed data', () => {
  it('has exactly 50 courses', () => {
    expect(initialCourses.length).toBe(50);
  });

  it('has at least 10 categories covered', () => {
    const cats = new Set(initialCourses.map(c => c.category));
    expect(cats.size).toBeGreaterThanOrEqual(10);
  });

  it('has 1 administrator', () => {
    expect(initialUsers.filter(u => u.role === 'administrator').length).toBe(1);
  });

  it('has 5 instructors', () => {
    expect(initialUsers.filter(u => u.role === 'instructor').length).toBe(5);
  });

  it('has at least 35 students', () => {
    expect(initialUsers.filter(u => u.role === 'student').length).toBeGreaterThanOrEqual(35);
  });

  it('has 4 cold-start students', () => {
    const coldIds = ['cold-1', 'cold-2', 'cold-3', 'cold-4'];
    const cold = initialUsers.filter(u => coldIds.includes(u.id));
    expect(cold.length).toBe(4);
    // Each cold-start student has ≤2 interactions
    cold.forEach(u => {
      const count = initialInteractions.filter(x => x.userId === u.id).length;
      expect(count).toBeLessThanOrEqual(2);
    });
  });

  it('all courses have at least one quiz question', () => {
    initialCourses.forEach(c => {
      expect(c.questions.length).toBeGreaterThanOrEqual(1);
    });
  });

  it('all courses have a working image URL per category', () => {
    initialCourses.forEach(c => {
      expect(c.image).toMatch(/^https:\/\/images\.unsplash\.com\/photo-/);
    });
  });

  it('gives every seeded course an image from the per-course map', () => {
    expect(Object.keys(courseImages).length).toBe(50);
  });

  it('never repeats an image inside one category', () => {
    const byCategory = new Map<string, Set<string>>();
    initialCourses.forEach(c => {
      const set = byCategory.get(c.category) ?? new Set<string>();
      set.add(c.image);
      byCategory.set(c.category, set);
    });
    const courseCounts = new Map<string, number>();
    initialCourses.forEach(c => courseCounts.set(c.category, (courseCounts.get(c.category) ?? 0) + 1));
    byCategory.forEach((images, category) => {
      expect(images.size).toBe(courseCounts.get(category));
    });
  });

  it('uses mostly unique images across the whole catalogue', () => {
    const distinct = new Set(initialCourses.map(c => c.image)).size;
    expect(distinct).toBeGreaterThanOrEqual(45);
    expect(distinct).toBeLessThanOrEqual(initialCourses.length);
  });

  it('all courses have at least 1 lesson', () => {
    initialCourses.forEach(c => {
      expect(c.lessons.length).toBeGreaterThan(0);
    });
  });

  it('all courses are approved', () => {
    initialCourses.forEach(c => {
      expect(c.status).toBe('approved');
    });
  });

  it('all interactions reference valid user ids', () => {
    const userIds = new Set(initialUsers.map(u => u.id));
    initialInteractions.forEach(x => {
      expect(userIds.has(x.userId)).toBe(true);
    });
  });

  it('all interactions reference valid course ids', () => {
    const courseIds = new Set(initialCourses.map(c => c.id));
    initialInteractions.forEach(x => {
      expect(courseIds.has(x.courseId)).toBe(true);
    });
  });
});
