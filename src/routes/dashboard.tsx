import { createFileRoute } from '@tanstack/react-router';
import { Dashboard } from '@/components/learnhub/dashboard';
import { Access } from '@/components/learnhub/shared';
import { metadata } from '@/lib/learnhub-data';

export const Route = createFileRoute('/dashboard')({
  head: () => metadata('Overview'),
  component: DashboardPage,
});

function DashboardPage() {
  return (
    <Access>
      <Dashboard />
    </Access>
  );
}
