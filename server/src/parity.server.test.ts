// @vitest-environment node
/* Engine-port parity: the client engine (src/lib/recommendations.ts) and the server
   port (server/src/recommendations.ts) must produce identical recommendations. */
import { describe, expect, it } from 'vitest';
import {
  recommend as clientRecommend,
  gradeQuiz as clientGradeQuiz,
  metrics as clientMetrics,
} from '@/lib/recommendations';
import {
  initialCourses, initialUsers, initialInteractions, courseImages,
} from '@/lib/learnhub-data';
import { recommend as serverRecommend, gradeQuiz as serverGradeQuiz, metrics as serverMetrics } from './recommendations';
import type { RecCourse, RecInteraction, RecUser } from './recommendations';
import { portCourses, portUsers, portInteractions, courseImages as portCourseImages } from './port-seed';

function clientCourse(c: typeof initialCourses[number]) {
  return c;
}

function serverCourse(c: typeof initialCourses[number]): RecCourse {
  return { id: c.id, category: c.category, tags: c.tags, status: c.status, students: c.students, rating: c.rating };
}

function serverUser(u: typeof initialUsers[number]): RecUser {
  return { id: u.id, role: u.role, active: u.active, interests: u.interests };
}

function serverInteraction(x: typeof initialInteractions[number]): RecInteraction {
  return { userId: x.userId, courseId: x.courseId, weight: x.weight };
}

describe('engine port parity', () => {
  const student = initialUsers.find(u => u.id === 'student')!;
  const coldUser = initialUsers.find(u => u.id === 'cold-1')!;

  it('produces identical ids, order, methods, and scores on the seed dataset', () => {
    const enrolled = ['react', 'ux', 'python'];
    const client = clientRecommend(student, initialCourses, initialInteractions, enrolled);
    const server = serverRecommend(
      serverUser(student),
      initialCourses.map(serverCourse),
      initialInteractions.map(serverInteraction),
      enrolled,
    );
    expect(server.map(r => r.course.id)).toEqual(client.map(r => r.course.id));
    client.forEach((c, index) => {
      expect(server[index]!.method).toBe(c.method);
      expect(server[index]!.reason).toBe(c.reason);
      expect(server[index]!.score).toBeCloseTo(c.score, 12);
      expect(server[index]!.cf).toBeCloseTo(c.cf, 12);
      expect(server[index]!.cbf).toBeCloseTo(c.cbf, 12);
    });
  });

  it('matches on cold-start users and for every weight blend', () => {
    const coldClient = clientRecommend(coldUser, initialCourses, initialInteractions, []);
    const coldServer = serverRecommend(
      serverUser(coldUser),
      initialCourses.map(serverCourse),
      initialInteractions.map(serverInteraction),
      [],
    );
    expect(coldServer.map(r => r.course.id)).toEqual(coldClient.map(r => r.course.id));
    coldServer.forEach((r, index) => expect(r.method).toBe(coldClient[index]!.method));

    for (const [cf, cbf] of [[0, 1], [1, 0], [0.5, 0.5], [0.4, 0.6], [0.7, 0.3]] as const) {
      const a = clientRecommend(student, initialCourses, initialInteractions, ['react', 'ux', 'python'], cf, cbf);
      const b = serverRecommend(
        serverUser(student),
        initialCourses.map(serverCourse),
        initialInteractions.map(serverInteraction),
        ['react', 'ux', 'python'],
        cf,
        cbf,
      );
      expect(b.map(r => r.course.id)).toEqual(a.map(r => r.course.id));
    }
  });

  it('keeps gradeQuiz and metrics numerically identical', () => {
    expect(serverGradeQuiz([0, 1, 2, 3, 0], [0, 1, 2, 0, 1])).toBe(clientGradeQuiz([0, 1, 2, 3, 0], [0, 1, 2, 0, 1]));
    expect(serverGradeQuiz([], [])).toBe(clientGradeQuiz([], []));
    expect(serverMetrics(['a', 'b'], ['a'], 2)).toEqual(clientMetrics(['a', 'b'], ['a'], 2));
  });
});

describe('seed port parity', () => {
  it('mirrors the frontend course, user, and interaction seeds', () => {
    expect(portCourses.length).toBe(initialCourses.length);
    expect(portCourses.map(c => c.id)).toEqual(initialCourses.map(c => c.id));
    portCourses.forEach((port, index) => {
      const front = initialCourses[index]!;
      expect(port.title).toBe(front.title);
      expect(port.category).toBe(front.category);
      expect(port.difficulty).toBe(front.difficulty);
      expect(port.instructorId).toBe(front.instructorId);
      expect(port.rating).toBeCloseTo(front.rating);
      expect(port.students).toBe(front.students);
      expect(port.duration).toBe(front.duration);
      expect(port.passing).toBe(front.passing);
      expect(port.tags).toEqual(front.tags);
      expect(port.lessons.map(l => l.id)).toEqual(front.lessons.map(l => l.id));
      expect(port.lessons.map(l => l.duration)).toEqual(front.lessons.map(l => l.duration));
      expect(port.questions.length).toBe(front.questions.length);
      expect(port.questions.map(q => q.correct)).toEqual(front.questions.map(q => q.correct));
    });

    expect(portUsers.length).toBe(initialUsers.length);
    portUsers.forEach((port, index) => {
      const front = initialUsers[index]!;
      expect(port.id).toBe(front.id);
      expect(port.email.toLowerCase()).toBe(front.email.toLowerCase());
      expect(port.role).toBe(front.role);
      expect(port.active).toBe(front.active);
      expect(port.interests).toEqual(front.interests);
    });

    expect(portInteractions.length).toBe(initialInteractions.length);
    expect(portInteractions).toEqual(initialInteractions);
  });

  it('resolves identical course images', () => {
    expect(Object.keys(portCourseImages).length).toBe(Object.keys(courseImages).length);
    Object.keys(courseImages).forEach(id => {
      expect(portCourseImages[id]).toBe(courseImages[id]);
    });
  });
});

void clientCourse;
