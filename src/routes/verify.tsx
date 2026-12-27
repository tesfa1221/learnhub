import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useHub } from '@/components/learnhub/store';
import { Shell, PageHeading } from '@/components/learnhub/shared';
import { metadata } from '@/lib/learnhub-data';

export const Route = createFileRoute('/verify')({
  validateSearch: (s: Record<string, unknown>): { code?: string } =>
    typeof s['code'] === 'string' ? { code: s['code'] } : {},
  head: () => metadata('Verify a certificate'),
  component: Verify,
});

type VerifyResult = { valid: boolean; userName?: string; courseTitle?: string };

function Verify() {
  const hub = useHub();
  const search = Route.useSearch();
  const [code, setCode] = useState(search.code ?? '');
  const [checked, setChecked] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<VerifyResult>({ valid: false });

  async function check(e: React.FormEvent) {
    e.preventDefault();
    if (!code.trim()) return;
    setLoading(true);
    setChecked(false);
    try {
      const r = await hub.verifyCertificate(code.trim().toUpperCase());
      setResult(r);
    } catch {
      setResult({ valid: false });
    } finally {
      setChecked(true);
      setLoading(false);
    }
  }

  return (
    <Shell title="Certificate verification">
      <PageHeading
        title="An achievement you can verify."
        description="Check a LearnHub certificate's verification code."
      />
      <div className="panel" style={{ maxWidth: 550 }}>
        <div className="notice">
          Verification codes have the form <strong>LH-USER-COURSE</strong>. The code
          appears on every issued certificate.
        </div>

        <form onSubmit={check}>
          <label className="field">
            Verification code
            <input
              required
              aria-label="Verification code"
              value={code}
              onChange={e => { setCode(e.target.value); setChecked(false); }}
              placeholder="LH-STUDENT-REACT"
              style={{ textTransform: 'uppercase', letterSpacing: 1 }}
            />
          </label>
          <button className="btn primary" disabled={loading}>
            <ShieldCheck size={15} />
            {loading ? 'Checking…' : 'Verify certificate'}
          </button>
        </form>

        {checked && (
          <div className="notification" style={{ marginTop: 20 }}>
            {result.valid ? <CheckCircle2 style={{ color: 'var(--green)' }} /> : <AlertCircle style={{ color: 'var(--destructive)' }} />}
            <div>
              <strong>
                {result.valid ? 'Valid LearnHub certificate' : 'Certificate not found'}
              </strong>
              {result.valid && result.userName && (
                <p>
                  <strong>{result.userName}</strong> successfully completed{' '}
                  <strong>{result.courseTitle}</strong>.
                </p>
              )}
              {!result.valid && (
                <p>
                  No matching certificate found. Check the code and try again, or{' '}
                  <Link to="/certificates" style={{ color: 'var(--green)' }}>
                    view your own certificates
                  </Link>.
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </Shell>
  );
}
