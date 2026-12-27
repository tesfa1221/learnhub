import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { t as API_ENABLED, u as useHub } from "./store-BVsNh4qp.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-DhbtiZMy~users-CZobhvuc~signup-0b4ApxDi~settings-B8k3I3~htp89wm7+[...].mjs";
import { t as ArrowLeft } from "../_libs/lucide-react3.mjs";
import { t as ArrowRight } from "../_libs/lucide-react4.mjs";
import { c as Play } from "../_libs/lucide-react5.mjs";
import { i as BookOpen } from "../_libs/lucide-react6.mjs";
import { t as CircleCheck } from "../_libs/lucide-react9.mjs";
import { t as Save } from "../_libs/lucide-react16.mjs";
import { c as Empty, d as Progress, p as Shell, t as Access, u as PageHeading } from "./shared-BYu-Ee4u.mjs";
import { t as Route } from "./learn._courseId-d4qE0Cxt.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/learn._courseId-rPoXiF6W.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function LearningRoom() {
	const hub = useHub();
	const { courseId } = Route.useParams();
	const { lesson: requested } = Route.useSearch();
	const navigate = Route.useNavigate();
	const c = hub.courses.find((x) => x.id === courseId);
	const i = Math.max(0, Math.min(requested ?? c?.lessons.findIndex((l) => !hub.myCompleted.includes(l.id)) ?? 0, (c?.lessons.length ?? 1) - 1));
	const l = c?.lessons[i];
	const noteKey = `${hub.user?.id}:${l?.id}`;
	const [note, setNote] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => setNote(hub.notes[noteKey] ?? ""), [noteKey, hub.notes]);
	(0, import_react.useEffect)(() => {
		if (API_ENABLED && c?.id) hub.loadNotes(c.id);
	}, [c?.id]);
	if (!hub.ready) return null;
	if (!c || !l) return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
		title: "Lesson not found",
		text: "Choose another course from My learning."
	}) });
	if (!hub.myEnrolled.includes(c.id)) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
		title: "This classroom is waiting for you",
		text: "Enroll in the course before starting its lessons."
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
		to: "/course/$courseId",
		params: { courseId: c.id },
		className: "btn primary",
		children: "View course"
	})] });
	const done = c.lessons.filter((x) => hub.myCompleted.includes(x.id)).length;
	const progress = Math.round(done / c.lessons.length * 100);
	function go(n) {
		navigate({
			to: ".",
			search: { lesson: n }
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Access, {
		role: "student",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
			title: "Learning room",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
				eyebrow: c.category,
				title: c.title,
				description: `${done} of ${c.lessons.length} lessons completed · Keep going, you've got this.`,
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/course/$courseId",
					params: { courseId: c.id },
					className: "btn",
					children: "Course details"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "learning-layout",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "lesson-content",
					children: [
						l.video ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(import_jsx_runtime.Fragment, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
							className: "video-frame",
							title: `Lesson video: ${l.title}`,
							src: l.video,
							allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
							allowFullScreen: true
						}, l.id) }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "panel",
							style: {
								display: "grid",
								placeItems: "center",
								aspectRatio: "16/9",
								borderRadius: 10,
								color: "var(--muted-foreground)",
								fontSize: 12,
								background: "var(--secondary)",
								textAlign: "center",
								padding: 20
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								style: {
									display: "flex",
									alignItems: "center",
									gap: 8
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 16 }), " This lesson is text-only — read the content below."]
							})
						}),
						l.image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: l.image,
							alt: `Illustration for ${l.title}`,
							style: {
								width: "100%",
								maxHeight: 340,
								objectFit: "cover",
								borderRadius: 10,
								margin: "18px 0"
							},
							onError: (e) => {
								e.target.style.display = "none";
							}
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "eyebrow",
							children: [
								"LESSON ",
								i + 1,
								" · ",
								l.duration,
								" MINUTES"
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: l.title }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: l.content }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "lesson-actions",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "btn",
									disabled: i === 0,
									onClick: () => go(i - 1),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { size: 15 }), "Previous lesson"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "btn primary",
									disabled: hub.myCompleted.includes(l.id),
									onClick: () => void hub.complete(c.id, l.id).catch((err) => toast.error(err instanceof Error ? err.message : "Completion failed.")),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 15 }), hub.myCompleted.includes(l.id) ? "Lesson completed" : "Mark as completed"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "btn",
									disabled: i === c.lessons.length - 1,
									onClick: () => go(i + 1),
									children: ["Next lesson", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 15 })]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "panel notes-panel",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Your personal notes" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									className: "notes-editor",
									"aria-label": "Personal lesson notes",
									value: note,
									onChange: (e) => setNote(e.target.value),
									placeholder: "Capture an idea, a question, or something you want to remember..."
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									className: "btn",
									onClick: () => {
										hub.setNotes((v) => ({
											...v,
											[noteKey]: note
										}));
										toast.success("Notes saved.");
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Save, { size: 15 }), "Save notes"]
								})
							]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
					className: "panel curriculum-sidebar",
					tabIndex: 0,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, {
							size: 18,
							style: {
								display: "inline",
								marginRight: 6
							}
						}), "Course curriculum"] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "results-count",
							children: [progress, "% complete"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Progress, { value: progress }),
						c.lessons.map((x, n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							className: `curriculum-button ${n === i ? "current" : ""}`,
							onClick: () => go(n),
							children: [
								hub.myCompleted.includes(x.id) ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { size: 16 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Play, { size: 15 }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: x.title }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [x.duration, "m"] })
							]
						}, x.id)),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/quiz/$courseId",
							params: { courseId: c.id },
							className: "btn primary",
							style: {
								width: "100%",
								marginTop: 20
							},
							children: ["Take the course quiz", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 14 })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", {
							style: {
								display: "block",
								marginTop: 12,
								fontSize: 10,
								lineHeight: 1.7
							},
							children: "Complete all lessons and pass the quiz to earn your certificate."
						})
					]
				})]
			})]
		})
	});
}
//#endregion
export { LearningRoom as component };
