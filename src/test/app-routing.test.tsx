import { QueryClient } from '@tanstack/react-query';
import { createRouter, rootRouteId } from '@tanstack/react-router';
import { describe, expect, it } from 'vitest';

import { routeTree } from '@/routeTree.gen';

// Match routes without running loaders or rendering: loaders may need a server or
// network the test run lacks, and jsdom never loads the stylesheets React waits on.
describe('App routing', () => {
  function makeRouter() {
    return createRouter({ routeTree, context: { queryClient: new QueryClient() } });
  }

  it('matches a page for / instead of falling back to not found', () => {
    const router = makeRouter();
    const matches = router.matchRoutes('/');
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  const pages = [
    '/courses',
    '/learning',
    '/saved',
    '/certificates',
    '/analytics',
    '/verify',
    '/login',
    '/signup',
    '/dashboard',
    '/about',
    '/pricing',
    '/settings',
    '/admin',
    '/instructor',
    '/users',
    '/recommendations',
  ];

  pages.forEach(path => {
    it(`matches a page for ${path}`, () => {
      const router = makeRouter();
      const matches = router.matchRoutes(path);
      expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
    });
  });

  it('matches course detail page', () => {
    const router = makeRouter();
    const matches = router.matchRoutes('/course/react');
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it('matches learning room page', () => {
    const router = makeRouter();
    const matches = router.matchRoutes('/learn/react');
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });

  it('matches quiz page', () => {
    const router = makeRouter();
    const matches = router.matchRoutes('/quiz/react');
    expect(matches.at(-1)?.routeId).not.toBe(rootRouteId);
  });
});
