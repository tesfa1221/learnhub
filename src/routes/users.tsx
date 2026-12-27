import {createFileRoute} from '@tanstack/react-router';
import {useState} from 'react';
import {UserCheck, UserX, Search} from 'lucide-react';
import {useHub} from '@/components/learnhub/store';
import {Shell, PageHeading, Access} from '@/components/learnhub/shared';
import {metadata, type Role} from '@/lib/learnhub-data';
import {toast} from 'sonner';

export const Route = createFileRoute('/users')({
  head: () => metadata('User management'),
  component: UserManagement,
});

const roleColors: Record<Role, string> = {
  student: 'approved',
  instructor: 'pending',
  administrator: 'rejected',
};

function UserManagement() {
  const hub = useHub();
  const [q, setQ] = useState('');
  const [roleFilter, setRoleFilter] = useState<Role | 'all'>('all');

  const filtered = hub.users.filter(u =>
    (roleFilter === 'all' || u.role === roleFilter) &&
    (!q || `${u.name} ${u.email}`.toLowerCase().includes(q.toLowerCase()))
  );

  function toggle(id: string) {
    const target = hub.users.find(u => u.id === id);
    hub.setUsers(prev => prev.map(u => u.id === id ? {...u, active: !u.active} : u));
    toast.success(target?.active ? `${target.name} deactivated.` : `${target?.name} reactivated.`);
  }

  const counts = {
    all: hub.users.length,
    student: hub.users.filter(u => u.role === 'student').length,
    instructor: hub.users.filter(u => u.role === 'instructor').length,
    administrator: hub.users.filter(u => u.role === 'administrator').length,
  };

  return (
    <Access role="administrator">
      <Shell title="User management">
        <PageHeading
          title="Manage your learning community."
          description="View, filter, and control access for every member of the platform."
        />

        <div className="analytics-stats" style={{marginBottom: 24}}>
          {(['all', 'student', 'instructor', 'administrator'] as const).map(r => (
            <div key={r} className="panel" style={{cursor: 'pointer', border: roleFilter === r ? '2px solid var(--primary)' : undefined}} onClick={() => setRoleFilter(r)}>
              <span style={{textTransform: 'capitalize'}}>{r === 'all' ? 'All users' : `${r}s`}</span>
              <strong>{counts[r]}</strong>
            </div>
          ))}
        </div>

        <div className="filter-bar" style={{marginBottom: 20}}>
          <div className="search-field" style={{maxWidth: 340}}>
            <Search size={17} />
            <input
              aria-label="Search users"
              placeholder="Search by name or email…"
              value={q}
              onChange={e => setQ(e.target.value)}
            />
          </div>
        </div>

        <div className="panel" style={{padding: 0, overflow: 'hidden'}}>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Interests</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(u => (
                  <tr key={u.id}>
                    <td>
                      <strong>{u.name}</strong>
                      <small>{u.email}</small>
                    </td>
                    <td><span className={`status ${roleColors[u.role]}`}>{u.role}</span></td>
                    <td>
                      <div style={{display: 'flex', gap: 5, flexWrap: 'wrap'}}>
                        {u.interests.length ? u.interests.map(i => <span key={i} className="status">{i}</span>) : <span style={{color: 'var(--muted-foreground)', fontSize: 10}}>—</span>}
                      </div>
                    </td>
                    <td><span className={`status ${u.active ? 'approved' : 'rejected'}`}>{u.active ? 'Active' : 'Inactive'}</span></td>
                    <td>
                      <button
                        className="btn"
                        style={{gap: 7, color: u.active ? 'var(--destructive)' : 'var(--green)'}}
                        disabled={u.id === hub.user?.id}
                        title={u.id === hub.user?.id ? 'Cannot deactivate your own account' : undefined}
                        onClick={() => toggle(u.id)}
                      >
                        {u.active ? <UserX size={13} /> : <UserCheck size={13} />}
                        {u.active ? 'Deactivate' : 'Reactivate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {filtered.length === 0 && (
          <p className="results-count" style={{textAlign: 'center', marginTop: 20}}>No users match your search.</p>
        )}
      </Shell>
    </Access>
  );
}
