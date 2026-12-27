import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { u as useHub } from "./store-BVsNh4qp.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-DhbtiZMy~users-CZobhvuc~signup-0b4ApxDi~settings-B8k3I3~htp89wm7+[...].mjs";
import { c as Empty, d as Progress, p as Shell, t as Access, u as PageHeading } from "./shared-BYu-Ee4u.mjs";
import { t as Route } from "./quiz._courseId-D-WTp0k5.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/quiz._courseId-C_nW212P.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function Quiz() {
	const hub = useHub();
	const { courseId } = Route.useParams();
	const c = hub.courses.find((x) => x.id === courseId);
	const total = c?.questions.length ?? 0;
	const [answers, setAnswers] = (0, import_react.useState)(() => Array(total).fill(-1));
	const [index, setIndex] = (0, import_react.useState)(0);
	const [result, setResult] = (0, import_react.useState)(null);
	if (!c || !hub.myEnrolled.includes(courseId)) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
		title: "Enroll to take this quiz",
		text: "Your next learning adventure is waiting in the catalogue."
	}) });
	const question = c.questions[index];
	const answered = answers.filter((a) => a >= 0).length;
	const allAnswered = answered === total;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Access, {
		role: "student",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
			title: "Course quiz",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
				title: "Put your learning into practice.",
				description: `${c.title} · ${total} question${total !== 1 ? "s" : ""} · Passing score ${c.passing}%`
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "panel quiz-panel",
				children: result === null && question ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "quiz-count",
						children: c.questions.map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							"aria-label": `Go to question ${i + 1}`,
							className: index === i ? "active" : "",
							onClick: () => setIndex(i),
							title: answers[i] !== void 0 && answers[i] >= 0 ? "Answered" : "Not yet answered",
							children: [i + 1, (answers[i] ?? -1) >= 0 ? " ✓" : ""]
						}, i))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, { value: Math.round(answered / total * 100) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "field-hint",
						style: { marginBottom: 16 },
						children: [
							answered,
							" of ",
							total,
							" answered"
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
						index + 1,
						". ",
						question.prompt
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "quiz-options",
						children: question.options.map((option, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "radio",
							name: `question-${index}`,
							checked: answers[index] === i,
							onChange: () => setAnswers((v) => v.map((a, n) => n === index ? i : a))
						}), option] }, i))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "quiz-nav",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn",
							disabled: index === 0,
							onClick: () => setIndex((v) => v - 1),
							children: "Previous"
						}), index < total - 1 ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn primary",
							onClick: () => setIndex((v) => v + 1),
							children: "Next question"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn primary",
							disabled: !allAnswered,
							title: !allAnswered ? "Answer all questions first" : void 0,
							onClick: () => void hub.quiz(c.id, answers).then(setResult),
							children: "Submit quiz"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "field-hint",
						style: { marginTop: 20 },
						children: "Answer every question before submitting. Use the numbered buttons to jump between questions."
					})
				] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "score-circle",
						children: [result, "%"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						style: { textAlign: "center" },
						children: (result ?? 0) >= c.passing ? "Great work — you passed!" : "You're learning. Keep going!"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "results-count",
						style: { textAlign: "center" },
						children: (result ?? 0) >= c.passing ? "Your hard work is paying off." : "Review the lessons and try again. No limit on retries."
					}),
					c.questions.map((q, i) => {
						const review = hub.quizReview[c.id];
						const correctIndex = review?.correct[i] ?? q.correct;
						const isCorrect = review ? review.correctness[i] === true : answers[i] === correctIndex;
						return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `quiz-review ${isCorrect ? "correct" : "incorrect"}`,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [
									i + 1,
									". ",
									q.prompt
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: ["Your answer: ", q.options[answers[i] ?? -1] ?? "Not answered"] }),
								!isCorrect && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
									style: { color: "var(--green)" },
									children: ["Correct answer: ", q.options[correctIndex] ?? "—"]
								})
							]
						}, i);
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "quiz-nav",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn",
							onClick: () => {
								setResult(null);
								setAnswers(Array(total).fill(-1));
								setIndex(0);
							},
							children: "Retry quiz"
						}), hub.certified(c) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/certificates",
							className: "btn primary",
							children: "View your certificate"
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/learn/$courseId",
							params: { courseId: c.id },
							className: "btn primary",
							children: "Continue lessons"
						})]
					})
				] })
			})]
		})
	});
}
//#endregion
export { Quiz as component };
