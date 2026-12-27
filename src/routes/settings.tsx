import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useState } from 'react';
import { Moon, Sun, LogOut, Check, Trash2, Eye, EyeOff } from 'lucide-react';
import { useHub } from '@/components/learnhub/store';
import { Shell, PageHeading, Access } from '@/components/learnhub/shared';
import { metadata, categories } from '@/lib/learnhub-data';
import { toast } from 'sonner';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from '@/components/ui/dialog';

export const Route = createFileRoute('/settings')({
  head: () => metadata('Settings'),
  component: Settings,
});

function Settings() {
  const hub      = useHub();
  const navigate = useNavigate();

  const [name,     setName]     = useState(hub.user?.name  ?? '');
  const [email,    setEmail]    = useState(hub.user?.email ?? '');
  const [interests, setInterests] = useState<string[]>(hub.user?.interests ?? []);

  // Change password UI state
  const [currentPw, setCurrentPw] = useState('');
  const [newPw,    setNewPw]    = useState('');
  const [showPw,   setShowPw]   = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  function saveProfile(e: React.FormEvent) {
    e.preventDefault();
    if (!hub.user) return;
    hub.updateProfile(name.trim() || hub.user.name, email.trim() || hub.user.email);
  }

  function handleChangePassword(e: React.FormEvent) {
    e.preventDefault();
    if (currentPw.length === 0 || newPw.length < 8) {
      toast.error('Password must be at least 8 characters.');
      return;
    }
    void hub.changePassword(currentPw, newPw)
      .then(() => {
        setCurrentPw('');
        setNewPw('');
        toast.success('Password updated successfully.');
      })
      .catch(err => toast.error(err instanceof Error ? err.message : 'Password update failed.'));
  }

  function toggleInterest(cat: string) {
    setInterests(prev => prev.includes(cat) ? prev.filter(x => x !== cat) : [...prev, cat]);
  }

  function saveInterests() {
    if (hub.user?.role !== 'student') return;
    void hub.updateInterests(interests).catch(err => toast.error(err instanceof Error ? err.message : 'Interests could not be updated.'));
  }

  function handleLogout() {
    hub.logout();
    void navigate({ to: '/login' });
  }

  function handleDeleteAccount() {
    hub.deleteAccount();
    toast.success('Account deleted. We hope to see you again.');
    void navigate({ to: '/' });
  }

  return (
    <Access>
      <Shell title="Settings">
        <PageHeading
          title="Your account settings."
          description="Manage your profile, appearance, and account preferences."
        />

        <div className="settings-grid">
          {/* Profile */}
          <div className="panel">
            <h2>Profile</h2>
            <p>Your display name and email shown across the workspace.</p>
            <form onSubmit={saveProfile}>
              <label className="field">
                Display name
                <input value={name} onChange={e => setName(e.target.value)} placeholder="Your name" />
              </label>
              <label className="field">
                Email address
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
              </label>
              <button className="btn primary" type="submit">Save profile</button>
            </form>
          </div>

          {/* Change password */}
          <div className="panel">
            <h2>Change password</h2>
            <p>Update your password. Use at least 8 characters.</p>
            <form onSubmit={handleChangePassword}>
              <label className="field">
                Current password
                <input
                  type={showPw ? 'text' : 'password'}
                  value={currentPw}
                  onChange={e => setCurrentPw(e.target.value)}
                  placeholder="Your current password"
                  autoComplete="current-password"
                />
              </label>
              <label className="field">
                New password
                <div className="password-wrap">
                  <input
                    type={showPw ? 'text' : 'password'}
                    value={newPw}
                    onChange={e => setNewPw(e.target.value)}
                    placeholder="Minimum 8 characters"
                  />
                  <button type="button" className="password-toggle" aria-label={showPw ? 'Hide' : 'Show'} onClick={() => setShowPw(v => !v)}>
                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </label>
              <button className="btn primary" type="submit" disabled={newPw.length === 0 || currentPw.length === 0}>Update password</button>
            </form>
          </div>

          {/* Appearance */}
          <div className="panel">
            <h2>Appearance</h2>
            <p>Choose how the interface looks.</p>
            <button className="btn" style={{ gap: 10 }} onClick={() => hub.setDark(v => !v)}>
              {hub.dark ? <Sun size={16} /> : <Moon size={16} />}
              {hub.dark ? 'Switch to light mode' : 'Switch to dark mode'}
            </button>
          </div>

          {/* Learning interests — only for students */}
          {hub.user?.role === 'student' && (
            <div className="panel" style={{ gridColumn: '1 / -1' }}>
              <h2>Learning interests</h2>
              <p>
                Select the topics you care about most. Your interests shape the recommendations
                you receive on the dashboard and in the course catalogue.
              </p>
              <div className="category-chips" style={{ marginBottom: 18, marginTop: 14 }}>
                {categories.map(cat => (
                  <button
                    key={cat}
                    type="button"
                    className={`chip ${interests.includes(cat) ? 'selected' : ''}`}
                    onClick={() => toggleInterest(cat)}
                    style={{ display: 'flex', alignItems: 'center', gap: 5 }}
                  >
                    {interests.includes(cat) && <Check size={11} />}
                    {cat}
                  </button>
                ))}
              </div>
              <button className="btn primary" onClick={saveInterests} disabled={interests.length === 0}>
                Save interests
              </button>
              {interests.length === 0 && (
                <p className="field-hint" style={{ marginTop: 8 }}>Select at least one interest.</p>
              )}
            </div>
          )}

          {/* Session */}
          <div className="panel">
            <h2>Session</h2>
            <p>Sign out of your account on this device.</p>
            <button className="btn" style={{ gap: 9 }} onClick={handleLogout}>
              <LogOut size={15} />Sign out
            </button>
          </div>

          {/* Delete account */}
          <div className="panel">
            <h2>Delete account</h2>
            <p>Permanently delete your account and all associated data. This cannot be undone.</p>
            <button
              className="btn"
              style={{ color: 'var(--destructive)', borderColor: 'var(--destructive)', gap: 9 }}
              onClick={() => setConfirmDelete(true)}
            >
              <Trash2 size={15} />Delete account
            </button>
          </div>
        </div>

        <Dialog open={confirmDelete} onOpenChange={setConfirmDelete}>
          <DialogContent>
            <DialogTitle>Delete your account?</DialogTitle>
            <DialogDescription>
              This will permanently remove your account, progress, and certificates. This action cannot be undone.
            </DialogDescription>
            <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
              <button className="btn" onClick={() => setConfirmDelete(false)}>Cancel</button>
              <button
                className="btn primary"
                style={{ background: 'var(--destructive)', borderColor: 'var(--destructive)' }}
                onClick={handleDeleteAccount}
              >
                Yes, delete account
              </button>
            </div>
          </DialogContent>
        </Dialog>
      </Shell>
    </Access>
  );
}
