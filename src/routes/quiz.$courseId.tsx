import { createFileRoute, Link } from '@tanstack/react-router';
import { useState } from 'react';
import { useHub } from '@/components/learnhub/store';
import { Shell, PageHeading, Access, Empty, Progress } from '@/components/learnhub/shared';
import { metadata } from '@/lib/learnhub-data';

export const Route = createFileRoute('/quiz/$courseId')({
  head: () => metadata('Course quiz'),
  component: Quiz,
});

function Quiz() {
  const hub = useHub();
  const { courseId } = Route.useParams();
  const c = hub.courses.find(x => x.id === courseId);

  const total = c?.questions.length ?? 0;
  const [answers, setAnswers] = useState<number[]>(() => Array(total).fill(-1));
  const [index, setIndex]     = useState(0);
  const [result, setResult]   = useState<number | null>(null);

  if (!c || !hub.myEnrolled.includes(courseId)) {
    return (
      <Shell>
        <Empty title="Enroll to take this quiz" text="Your next learning adventure is waiting in the catalogue." />
      </Shell>
    );
  }

  const question    = c.questions[index];
  const answered    = answers.filter(a => a >= 0).length;
  const allAnswered = answered === total;

  return (
    <Access role="student">
      <Shell title="Course quiz">
        <PageHeading
          title="Put your learning into practice."
          description={`${c.title} · ${total} question${total !== 1 ? 's' : ''} · Passing score ${c.passing}%`}
        />

        <div className="panel quiz-panel">
          {result === null && question ? (
            <>
              {/* Question navigator */}
              <div className="quiz-count">
                {c.questions.map((_, i) => (
                  <button
                    key={i}
                    aria-label={`Go to question ${i + 1}`}
                    className={index === i ? 'active' : ''}
                    onClick={() => setIndex(i)}
                    title={answers[i] !== undefined && answers[i]! >= 0 ? 'Answered' : 'Not yet answered'}
                  >
                    {i + 1}{(answers[i] ?? -1) >= 0 ? ' ✓' : ''}
                  </button>
                ))}
              </div>

              <Progress value={Math.round((answered / total) * 100)} />
              <p className="field-hint" style={{ marginBottom: 16 }}>
                {answered} of {total} answered
              </p>

              <h2>{index + 1}. {question.prompt}</h2>

              <div className="quiz-options">
                {question.options.map((option, i) => (
                  <label key={i}>
                    <input
                      type="radio"
                      name={`question-${index}`}
                      checked={answers[index] === i}
                      onChange={() => setAnswers(v => v.map((a, n) => n === index ? i : a))}
                    />
                    {option}
                  </label>
                ))}
              </div>

              <div className="quiz-nav">
                <button className="btn" disabled={index === 0} onClick={() => setIndex(v => v - 1)}>
                  Previous
                </button>
                {index < total - 1 ? (
                  <button className="btn primary" onClick={() => setIndex(v => v + 1)}>
                    Next question
                  </button>
                ) : (
                  <button
                    className="btn primary"
                    disabled={!allAnswered}
                    title={!allAnswered ? 'Answer all questions first' : undefined}
                    onClick={() => void hub.quiz(c.id, answers).then(setResult)}
                  >
                    Submit quiz
                  </button>
                )}
              </div>

              <p className="field-hint" style={{ marginTop: 20 }}>
                Answer every question before submitting. Use the numbered buttons to jump between questions.
              </p>
            </>
          ) : (
            <>
              <div className="score-circle">{result}%</div>
              <h2 style={{ textAlign: 'center' }}>
                {(result ?? 0) >= c.passing ? 'Great work — you passed!' : "You're learning. Keep going!"}
              </h2>
              <p className="results-count" style={{ textAlign: 'center' }}>
                {(result ?? 0) >= c.passing
                  ? 'Your hard work is paying off.'
                  : 'Review the lessons and try again. No limit on retries.'}
              </p>

              {/* Answer review — uses the server-graded review when available */}
              {c.questions.map((q, i) => {
                const review = hub.quizReview[c.id];
                const correctIndex = review?.correct[i] ?? q.correct;
                const isCorrect = review ? review.correctness[i] === true : answers[i] === correctIndex;
                return (
                  <div key={i} className={`quiz-review ${isCorrect ? 'correct' : 'incorrect'}`}>
                    <strong>{i + 1}. {q.prompt}</strong>
                    <p>Your answer: {q.options[answers[i] ?? -1] ?? 'Not answered'}</p>
                    {!isCorrect && (
                      <p style={{ color: 'var(--green)' }}>Correct answer: {q.options[correctIndex] ?? '—'}</p>
                    )}
                  </div>
                );
              })}

              <div className="quiz-nav">
                <button
                  className="btn"
                  onClick={() => {
                    setResult(null);
                    setAnswers(Array(total).fill(-1));
                    setIndex(0);
                  }}
                >
                  Retry quiz
                </button>
                {hub.certified(c) ? (
                  <Link to="/certificates" className="btn primary">View your certificate</Link>
                ) : (
                  <Link to="/learn/$courseId" params={{ courseId: c.id }} className="btn primary">
                    Continue lessons
                  </Link>
                )}
              </div>
            </>
          )}
        </div>
      </Shell>
    </Access>
  );
}
