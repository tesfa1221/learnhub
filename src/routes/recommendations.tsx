import {createFileRoute} from '@tanstack/react-router';
import {useState} from 'react';
import {useHub} from '@/components/learnhub/store';
import {Shell, PageHeading, Access} from '@/components/learnhub/shared';
import {evaluate} from '@/lib/recommendations';
import {metadata} from '@/lib/learnhub-data';

export const Route = createFileRoute('/recommendations')({
  head: () => metadata('Recommendation engine'),
  component: Recommendations,
});

function bar(value: number, color: string) {
  return (
    <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
      <div style={{flex: 1, height: 8, background: 'var(--muted)', borderRadius: 4, overflow: 'hidden'}}>
        <div style={{height: '100%', width: `${value * 100}%`, background: color, borderRadius: 4, transition: 'width .4s'}} />
      </div>
      <span style={{fontSize: 10, minWidth: 34, textAlign: 'right'}}>{(value * 100).toFixed(1)}%</span>
    </div>
  );
}

function Recommendations() {
  const hub = useHub();
  const [cf, setCf] = useState(hub.weights.cf * 100);
  const results = evaluate(hub.users, hub.courses, hub.interactions);

  function save() {
    void hub.configure(cf / 100);
  }

  const cfFraction = cf / 100;
  const cbfFraction = 1 - cfFraction;

  return (
    <Access role="administrator">
      <Shell title="Recommendations">
        <PageHeading
          title="Tune the recommendation engine."
          description="Adjust how much collaborative filtering (CF) and content-based filtering (CBF) contribute to each learner's recommendations."
        />

        <div className="settings-grid">
          <div className="panel">
            <h2 style={{fontSize: 17, marginBottom: 10}}>Blending weights</h2>
            <p style={{color: 'var(--muted-foreground)', fontSize: 12, lineHeight: 1.8, marginBottom: 22}}>
              CF learns from what similar learners enjoyed. CBF matches a learner's stated interests to course content. The two scores blend into one ranked list.
            </p>

            <div className="weights-bar">
              <span style={{width: `${cf}%`, minWidth: cf > 5 ? 40 : 0}}>{cf > 10 ? `CF ${cf.toFixed(0)}%` : ''}</span>
              <span style={{flex: 1, minWidth: cbfFraction * 100 > 5 ? 40 : 0}}>{cbfFraction * 100 > 10 ? `CBF ${(cbfFraction * 100).toFixed(0)}%` : ''}</span>
            </div>

            <div className="weight-control">
              <label style={{fontSize: 12, fontWeight: 500}}>Collaborative filtering — {cf.toFixed(0)}%</label>
              <input
                type="range" min={0} max={100} step={5}
                value={cf}
                onChange={e => setCf(Number(e.target.value))}
              />
              <div className="weight-values">
                <span>0% CF / 100% CBF</span>
                <span>100% CF / 0% CBF</span>
              </div>
            </div>

            <button className="btn primary" onClick={save}>Save configuration</button>

            <div className="algorithm-info" style={{marginTop: 24}}>
              <div><strong>Current setting:</strong> {cfFraction.toFixed(2)} CF · {cbfFraction.toFixed(2)} CBF</div>
              <div><strong>Live weight:</strong> {hub.weights.cf.toFixed(2)} CF · {hub.weights.cbf.toFixed(2)} CBF</div>
              <div><strong>Cold-start rule:</strong> new learners (&lt;3 interactions) fall back to pure CBF.</div>
            </div>
          </div>

          <div className="panel">
            <h2 style={{fontSize: 17, marginBottom: 10}}>How it works</h2>
            <div className="algorithm-info">
              <p><strong>Cosine similarity</strong> compares a learner's interaction vector against every peer's vector to find the closest neighbours.</p>
              <p><strong>Content profile</strong> is built from the learner's declared interests plus a weighted average of the categories they've interacted with.</p>
              <p><strong>Hybrid score</strong> = CF_weight × normalised_neighbour_score + CBF_weight × content_match.</p>
              <p>All logic is pure TypeScript in <code style={{fontSize: 10, background: 'var(--muted)', padding: '2px 5px', borderRadius: 4}}>src/lib/recommendations.ts</code> with no external AI.</p>
            </div>
          </div>
        </div>

        <section style={{marginTop: 28}}>
          <h2 style={{fontSize: 16, marginBottom: 6, fontFamily: 'Manrope,sans-serif'}}>Offline evaluation — leave-one-out cross-validation</h2>
          <p className="results-count" style={{marginBottom: 18}}>Each variant holds out the most recent interaction per student, recommends top-3, and measures whether the held-out course was predicted.</p>
          <div className="panel" style={{padding: 0, overflow: 'hidden'}}>
            <div className="table-scroll">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Algorithm variant</th>
                    <th>Precision@3</th>
                    <th>Recall@3</th>
                    <th>F1</th>
                    <th>Samples</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map(r => (
                    <tr key={r.name}>
                      <td><strong>{r.name}</strong></td>
                      <td style={{minWidth: 160}}>{bar(r.precision, 'var(--green)')}</td>
                      <td style={{minWidth: 160}}>{bar(r.recall, 'var(--blue)')}</td>
                      <td style={{minWidth: 160}}>{bar(r.f1, 'var(--purple)')}</td>
                      <td>{r.samples}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          <p className="field-hint" style={{marginTop: 12}}>
            Metrics are low due to the small demo dataset (8 student peers, sparse interactions). The evaluation logic in <code style={{fontSize: 10}}>recommendations.ts</code> scales correctly with real data.
          </p>
        </section>
      </Shell>
    </Access>
  );
}
