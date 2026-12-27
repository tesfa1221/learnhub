import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { n as toast } from "../_libs/sonner.mjs";
import { i as categoryImages, o as learnhubApi, r as categories, s as makeLessons, t as API_ENABLED, u as useHub } from "./store-BVsNh4qp.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-DhbtiZMy~users-CZobhvuc~signup-0b4ApxDi~settings-B8k3I3~htp89wm7+[...].mjs";
import { a as GripVertical, i as Image, n as Plus, o as ArrowUp, r as Pencil, s as ArrowDown, t as Video } from "../_libs/lucide-react2.mjs";
import { i as BookOpen, n as ChevronUp, r as ChevronDown } from "../_libs/lucide-react6.mjs";
import { t as Eye } from "../_libs/lucide-react12.mjs";
import { t as X } from "../_libs/lucide-react14.mjs";
import { t as Trash2 } from "../_libs/lucide-react18.mjs";
import { p as Shell, t as Access, u as PageHeading } from "./shared-BYu-Ee4u.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/instructor-gW35ru3r.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CLOUD_NOT_CONFIGURED = "Cloud storage not configured — file kept for this session only.";
/** Uploads through the backend when API mode is on; returns null when the caller must fall back. */
async function uploadToCloud(file) {
	if (!API_ENABLED) return null;
	try {
		const res = await learnhubApi.uploadFile(file);
		toast.success(`"${file.name}" uploaded to cloud storage.`);
		return res.url;
	} catch (error) {
		const message = error instanceof Error ? error.message : "";
		toast.error(message === "storage-not-configured" ? CLOUD_NOT_CONFIGURED : message || "Upload failed.");
		return null;
	}
}
var blankQuestion = () => ({
	prompt: "",
	options: [
		"",
		"",
		"",
		""
	],
	correct: 0
});
function blankLesson(courseId, index) {
	return {
		id: `${courseId}-${index}-${Date.now()}`,
		title: `Lesson ${index + 1}`,
		content: "",
		video: "",
		image: "",
		duration: 15
	};
}
function blankCourse(instructorId, instructor) {
	const id = `course-${Date.now()}`;
	return {
		id,
		title: "",
		description: "",
		category: "Web Development",
		tags: [],
		difficulty: "Beginner",
		instructor,
		instructorId,
		image: categoryImages["Web Development"] ?? "",
		rating: 0,
		students: 0,
		duration: 4,
		status: "draft",
		rejection: "",
		lessons: makeLessons(id, [
			"Introduction",
			"Core concepts",
			"Hands-on practice",
			"Wrapping up"
		]),
		questions: Array.from({ length: 5 }, blankQuestion),
		passing: 80
	};
}
function QuestionEditor({ q, index, onChange, onRemove, canRemove }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "question-editor",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: {
					display: "flex",
					justifyContent: "space-between",
					alignItems: "center",
					marginBottom: 8
				},
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
					style: { fontSize: 12 },
					children: ["Question ", index + 1]
				}), canRemove && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					className: "btn",
					style: {
						padding: "4px 8px",
						color: "var(--destructive)"
					},
					onClick: onRemove,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 13 })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "field",
				style: { marginBottom: 10 },
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					value: q.prompt,
					onChange: (e) => onChange({
						...q,
						prompt: e.target.value
					}),
					placeholder: "Enter the question prompt"
				})
			}),
			q.options.map((opt, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "option-edit",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "radio",
					name: `correct-${index}`,
					checked: q.correct === i,
					onChange: () => onChange({
						...q,
						correct: i
					}),
					title: `Mark option ${i + 1} as correct`
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
					type: "text",
					value: opt,
					onChange: (e) => {
						const opts = [...q.options];
						opts[i] = e.target.value;
						onChange({
							...q,
							options: opts
						});
					},
					placeholder: `Option ${i + 1}${q.correct === i ? " ✓ correct" : ""}`
				})]
			}, i))
		]
	});
}
function LessonRow({ lesson, index, total, onChange, onRemove, onMoveUp, onMoveDown }) {
	const [expanded, setExpanded] = (0, import_react.useState)(false);
	const videoRef = (0, import_react.useRef)(null);
	const imageRef = (0, import_react.useRef)(null);
	async function handleVideoFile(file) {
		const url = await uploadToCloud(file) ?? URL.createObjectURL(file);
		onChange({
			...lesson,
			video: url
		});
		toast.success(`Video "${file.name}" loaded (session only).`);
	}
	async function handleImageFile(file) {
		const uploaded = await uploadToCloud(file);
		if (uploaded) {
			onChange({
				...lesson,
				image: uploaded
			});
			return;
		}
		const reader = new FileReader();
		reader.onload = (e) => {
			if (typeof e.target?.result === "string") {
				onChange({
					...lesson,
					image: e.target.result
				});
				toast.success(`Image "${file.name}" uploaded.`);
			}
		};
		reader.readAsDataURL(file);
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		style: {
			border: "1px solid var(--border)",
			borderRadius: 8,
			marginBottom: 10,
			overflow: "hidden"
		},
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "lesson-builder-row",
			style: {
				borderRadius: 0,
				border: "none",
				margin: 0
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(GripVertical, {
					size: 15,
					style: {
						color: "var(--muted-foreground)",
						flexShrink: 0
					}
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", {
					style: {
						flex: 1,
						fontSize: 12
					},
					children: [
						String(index + 1).padStart(2, "0"),
						" · ",
						lesson.title || /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", {
							style: {
								fontWeight: 400,
								color: "var(--muted-foreground)"
							},
							children: "Untitled lesson"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					style: {
						fontSize: 10,
						color: "var(--muted-foreground)"
					},
					children: [lesson.duration, " min"]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					title: "Move up",
					disabled: index === 0,
					onClick: onMoveUp,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUp, { size: 13 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					title: "Move down",
					disabled: index === total - 1,
					onClick: onMoveDown,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowDown, { size: 13 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					title: expanded ? "Collapse" : "Edit",
					onClick: () => setExpanded((v) => !v),
					children: expanded ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { size: 13 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 13 })
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					type: "button",
					title: "Remove lesson",
					style: { color: "var(--destructive)" },
					onClick: onRemove,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 14 })
				})
			]
		}), expanded && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			style: {
				padding: "14px 16px",
				background: "var(--background)",
				borderTop: "1px solid var(--border)"
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "form-grid",
					style: { marginBottom: 12 },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field",
						style: { margin: 0 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Lesson title" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: lesson.title,
							onChange: (e) => onChange({
								...lesson,
								title: e.target.value
							}),
							placeholder: "e.g. Introduction to React"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field",
						style: { margin: 0 },
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Duration (minutes)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							type: "number",
							min: 1,
							max: 300,
							value: lesson.duration,
							onChange: (e) => onChange({
								...lesson,
								duration: Number(e.target.value)
							})
						})]
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					style: { marginBottom: 12 },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Lesson content" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
						value: lesson.content,
						onChange: (e) => onChange({
							...lesson,
							content: e.target.value
						}),
						placeholder: "Describe what students will learn in this lesson…",
						style: { minHeight: 90 }
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					style: { marginBottom: 0 },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							style: {
								display: "flex",
								alignItems: "center",
								gap: 6
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { size: 14 }), " Lesson video"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: lesson.video,
							onChange: (e) => onChange({
								...lesson,
								video: e.target.value
							}),
							placeholder: "YouTube embed URL — e.g. https://www.youtube-nocookie.com/embed/VIDEO_ID"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "field-hint",
							style: { marginTop: 6 },
							children: "Paste a YouTube embed URL, or upload a local video file (session only — replace with cloud storage in production)."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								display: "flex",
								gap: 8,
								marginTop: 8
							},
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "btn",
									style: { gap: 7 },
									onClick: () => {
										const url = prompt("Paste a YouTube video URL or embed URL:");
										if (!url) return;
										const embed = url.replace("watch?v=", "embed/").replace("youtu.be/", "www.youtube-nocookie.com/embed/").replace("youtube.com/embed/", "youtube-nocookie.com/embed/");
										onChange({
											...lesson,
											video: embed.includes("embed") ? embed : url
										});
										toast.success("Video URL set.");
									},
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { size: 13 }), " Set YouTube URL"]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "btn",
									style: { gap: 7 },
									onClick: () => videoRef.current?.click(),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Video, { size: 13 }), " Upload video file"]
								}),
								lesson.video && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "btn",
									style: {
										color: "var(--destructive)",
										gap: 7
									},
									onClick: () => onChange({
										...lesson,
										video: ""
									}),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 13 }), " Remove"]
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: videoRef,
							type: "file",
							accept: "video/*",
							style: { display: "none" },
							onChange: (e) => {
								const f = e.target.files?.[0];
								if (f) handleVideoFile(f);
							}
						}),
						lesson.video && lesson.video.includes("embed") && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							style: {
								marginTop: 10,
								borderRadius: 8,
								overflow: "hidden",
								aspectRatio: "16/9"
							},
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("iframe", {
								src: lesson.video,
								style: {
									width: "100%",
									height: "100%",
									border: 0
								},
								title: "Lesson video preview",
								allow: "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture",
								allowFullScreen: true
							})
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "field",
					style: {
						marginBottom: 0,
						marginTop: 16
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							style: {
								display: "flex",
								alignItems: "center",
								gap: 6
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { size: 14 }), " Lesson image (optional)"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							value: lesson.image,
							onChange: (e) => onChange({
								...lesson,
								image: e.target.value
							}),
							placeholder: "https://images.unsplash.com/… — shown above the lesson content"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								display: "flex",
								gap: 8,
								marginTop: 8
							},
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "btn",
								style: { gap: 7 },
								onClick: () => imageRef.current?.click(),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { size: 13 }), " Upload image"]
							}), lesson.image && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "btn",
								style: {
									color: "var(--destructive)",
									gap: 7
								},
								onClick: () => onChange({
									...lesson,
									image: ""
								}),
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, { size: 13 }), " Remove"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							ref: imageRef,
							type: "file",
							accept: "image/*",
							style: { display: "none" },
							onChange: (e) => {
								const f = e.target.files?.[0];
								if (f) handleImageFile(f);
							}
						}),
						lesson.image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: lesson.image,
							alt: "Lesson illustration",
							style: {
								marginTop: 10,
								width: "100%",
								maxHeight: 180,
								objectFit: "cover",
								borderRadius: 8
							},
							onError: (e) => {
								e.target.style.display = "none";
							}
						})
					]
				})
			]
		})]
	});
}
function CourseEditor({ course, onSave, onCancel }) {
	const [draft, setDraft] = (0, import_react.useState)(course);
	const [tab, setTab] = (0, import_react.useState)("details");
	const [newTitle, setNewTitle] = (0, import_react.useState)("");
	const imageInputRef = (0, import_react.useRef)(null);
	function set(key, value) {
		setDraft((d) => ({
			...d,
			[key]: value
		}));
	}
	function handleCategoryChange(cat) {
		set("category", cat);
		if (!draft.image || Object.values(categoryImages).includes(draft.image)) set("image", categoryImages[cat] ?? draft.image);
	}
	async function handleCoverFile(file) {
		const uploaded = await uploadToCloud(file);
		if (uploaded) {
			set("image", uploaded);
			return;
		}
		const reader = new FileReader();
		reader.onload = (e) => {
			if (typeof e.target?.result === "string") {
				set("image", e.target.result);
				toast.success(`Cover image "${file.name}" uploaded.`);
			}
		};
		reader.readAsDataURL(file);
	}
	function moveLesson(index, dir) {
		const lessons = [...draft.lessons];
		const target = index + dir;
		if (target < 0 || target >= lessons.length) return;
		[lessons[index], lessons[target]] = [lessons[target], lessons[index]];
		set("lessons", lessons);
	}
	function addLesson() {
		const title = newTitle.trim() || `Lesson ${draft.lessons.length + 1}`;
		const lesson = blankLesson(draft.id, draft.lessons.length);
		set("lessons", [...draft.lessons, {
			...lesson,
			title
		}]);
		setNewTitle("");
	}
	function updateLesson(index, updated) {
		const lessons = [...draft.lessons];
		lessons[index] = updated;
		set("lessons", lessons);
	}
	function removeLesson(index) {
		set("lessons", draft.lessons.filter((_, n) => n !== index));
	}
	function addQuestion() {
		set("questions", [...draft.questions, blankQuestion()]);
	}
	function updateQuestion(index, updated) {
		const qs = [...draft.questions];
		qs[index] = updated;
		set("questions", qs);
	}
	function removeQuestion(index) {
		if (draft.questions.length <= 1) {
			toast.error("Keep at least one question.");
			return;
		}
		set("questions", draft.questions.filter((_, n) => n !== index));
	}
	function submit(e) {
		e.preventDefault();
		if (!draft.title.trim()) {
			toast.error("Course title is required.");
			return;
		}
		if (!draft.description.trim()) {
			toast.error("Course description is required.");
			return;
		}
		if (draft.lessons.length === 0) {
			toast.error("Add at least one lesson.");
			return;
		}
		if (draft.questions.length === 0) {
			toast.error("Add at least one quiz question.");
			return;
		}
		if (draft.questions.some((q) => !q.prompt.trim() || q.options.some((o) => !o.trim()))) {
			toast.error("Complete all quiz questions and their options.");
			return;
		}
		onSave({
			...draft,
			status: "pending",
			tags: [draft.category, draft.difficulty]
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
		onSubmit: submit,
		style: { marginTop: 20 },
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				style: {
					display: "flex",
					gap: 10,
					marginBottom: 22,
					borderBottom: "1px solid var(--border)",
					paddingBottom: 14,
					flexWrap: "wrap"
				},
				children: [[
					"details",
					"lessons",
					"quiz"
				].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: `btn ${tab === t ? "primary" : ""}`,
					onClick: () => setTab(t),
					style: { textTransform: "capitalize" },
					children: [t, t === "lessons" ? ` (${draft.lessons.length})` : t === "quiz" ? ` (${draft.questions.length}Q)` : ""]
				}, t)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						marginLeft: "auto",
						display: "flex",
						gap: 8
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						className: "btn",
						onClick: onCancel,
						children: "Cancel"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "btn primary",
						children: "Submit for review"
					})]
				})]
			}),
			tab === "details" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "builder-grid",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Course title *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
							required: true,
							value: draft.title,
							onChange: (e) => set("title", e.target.value),
							placeholder: "e.g. Advanced React Patterns"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Description *" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
							required: true,
							value: draft.description,
							onChange: (e) => set("description", e.target.value),
							placeholder: "What will students learn?"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "form-grid",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Category" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								style: {
									border: "1px solid var(--border)",
									borderRadius: 7,
									padding: "11px 13px",
									background: "var(--card)",
									color: "var(--foreground)",
									fontSize: 12,
									width: "100%"
								},
								value: draft.category,
								onChange: (e) => handleCategoryChange(e.target.value),
								children: categories.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: c }, c))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Difficulty" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("select", {
								style: {
									border: "1px solid var(--border)",
									borderRadius: 7,
									padding: "11px 13px",
									background: "var(--card)",
									color: "var(--foreground)",
									fontSize: 12,
									width: "100%"
								},
								value: draft.difficulty,
								onChange: (e) => set("difficulty", e.target.value),
								children: [
									"Beginner",
									"Intermediate",
									"Advanced"
								].map((d) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", { children: d }, d))
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "form-grid",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Duration (hours)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 1,
								max: 99,
								value: draft.duration,
								onChange: (e) => set("duration", Number(e.target.value))
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "field",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", { children: "Passing score (%)" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								type: "number",
								min: 1,
								max: 100,
								value: draft.passing,
								onChange: (e) => set("passing", Number(e.target.value))
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "field",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
								style: {
									display: "flex",
									alignItems: "center",
									gap: 6
								},
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { size: 14 }), " Cover image"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: draft.image,
								onChange: (e) => set("image", e.target.value),
								placeholder: "https://images.unsplash.com/…"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "field-hint",
								style: { marginTop: 6 },
								children: "Paste an image URL, or upload a file. Category images are set automatically."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								style: {
									display: "flex",
									gap: 8,
									marginTop: 8
								},
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "btn",
									style: { gap: 7 },
									onClick: () => imageInputRef.current?.click(),
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Image, { size: 13 }), " Upload image"]
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								ref: imageInputRef,
								type: "file",
								accept: "image/*",
								style: { display: "none" },
								onChange: (e) => {
									const f = e.target.files?.[0];
									if (f) handleCoverFile(f);
								}
							})
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel",
					style: { height: "fit-content" },
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							style: {
								fontSize: 15,
								marginBottom: 12
							},
							children: "Preview"
						}),
						draft.image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: draft.image,
							alt: "Course cover",
							style: {
								width: "100%",
								height: 150,
								objectFit: "cover",
								borderRadius: 8,
								marginBottom: 12
							},
							onError: (e) => {
								e.target.style.display = "none";
							}
						}),
						draft.title ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							style: {
								fontSize: 14,
								marginBottom: 8
							},
							children: draft.title
						}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							style: {
								color: "var(--muted-foreground)",
								fontSize: 12
							},
							children: "Enter a title to preview."
						}),
						draft.description && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							style: {
								fontSize: 12,
								color: "var(--muted-foreground)",
								lineHeight: 1.7
							},
							children: draft.description
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							style: {
								display: "flex",
								gap: 8,
								marginTop: 14,
								flexWrap: "wrap"
							},
							children: [
								draft.category && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "status approved",
									children: draft.category
								}),
								draft.difficulty && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "status",
									children: draft.difficulty
								}),
								draft.duration > 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
									className: "status",
									children: [draft.duration, "h"]
								})
							]
						})
					]
				})]
			}),
			tab === "lessons" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
					className: "results-count",
					style: { marginBottom: 16 },
					children: [
						draft.lessons.length,
						" lesson",
						draft.lessons.length !== 1 ? "s" : "",
						" · Click the pencil icon to edit content and video"
					]
				}),
				draft.lessons.map((l, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LessonRow, {
					lesson: l,
					index: i,
					total: draft.lessons.length,
					onChange: (updated) => updateLesson(i, updated),
					onRemove: () => removeLesson(i),
					onMoveUp: () => moveLesson(i, -1),
					onMoveDown: () => moveLesson(i, 1)
				}, l.id)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						display: "flex",
						gap: 8,
						marginTop: 14
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						style: {
							flex: 1,
							border: "1px solid var(--border)",
							borderRadius: 7,
							padding: "10px 13px",
							background: "var(--card)",
							fontSize: 12,
							color: "var(--foreground)"
						},
						value: newTitle,
						onChange: (e) => setNewTitle(e.target.value),
						onKeyDown: (e) => {
							if (e.key === "Enter") {
								e.preventDefault();
								addLesson();
							}
						},
						placeholder: "New lesson title…"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "btn",
						onClick: addLesson,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 14 }), "Add lesson"]
					})]
				})
			] }),
			tab === "quiz" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					style: {
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
						marginBottom: 16
					},
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "results-count",
						style: { margin: 0 },
						children: [
							draft.questions.length,
							" question",
							draft.questions.length !== 1 ? "s" : "",
							" · minimum 1, recommended 5–10"
						]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "field-hint",
						style: { margin: "4px 0 0" },
						children: "Mark the correct answer with the radio button. Add as many questions as you need."
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "btn primary",
						style: { gap: 7 },
						onClick: addQuestion,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 13 }), "Add question"]
					})]
				}),
				draft.questions.map((q, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QuestionEditor, {
					q,
					index: i,
					onChange: (updated) => updateQuestion(i, updated),
					onRemove: () => removeQuestion(i),
					canRemove: draft.questions.length > 1
				}, i)),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "btn",
					style: {
						marginTop: 8,
						gap: 7
					},
					onClick: addQuestion,
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 13 }), "Add another question"]
				})
			] })
		]
	});
}
function Instructor() {
	const hub = useHub();
	const myCourses = hub.courses.filter((c) => c.instructorId === hub.user?.id);
	const [editing, setEditing] = (0, import_react.useState)(null);
	const [expanded, setExpanded] = (0, import_react.useState)(null);
	const stats = [
		{
			label: "Published",
			value: myCourses.filter((c) => c.status === "approved").length
		},
		{
			label: "Pending review",
			value: myCourses.filter((c) => c.status === "pending").length
		},
		{
			label: "Drafts",
			value: myCourses.filter((c) => c.status === "draft").length
		},
		{
			label: "Total learners",
			value: myCourses.reduce((s, c) => s + c.students, 0).toLocaleString()
		}
	];
	function handleSave(c) {
		hub.saveCourse(c).then(() => setEditing(null)).catch((err) => toast.error(err instanceof Error ? err.message : "Course could not be saved."));
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Access, {
		role: "instructor",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
			title: "My courses",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
					title: "Your course studio.",
					description: "Create, edit, and manage your courses. Submissions go to the administrator for review before publishing.",
					action: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "btn primary",
						onClick: () => setEditing(blankCourse(hub.user.id, hub.user.name)),
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Plus, { size: 15 }), "New course"]
					})
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "analytics-stats",
					style: { marginBottom: 24 },
					children: stats.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "panel",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.label }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: s.value })]
					}, s.label))
				}),
				editing && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "panel",
					style: { marginBottom: 24 },
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						style: {
							display: "flex",
							justifyContent: "space-between",
							alignItems: "center"
						},
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							style: { fontSize: 17 },
							children: editing.title ? `Editing: ${editing.title}` : "New course"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "btn",
							onClick: () => setEditing(null),
							children: "Discard"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CourseEditor, {
						course: editing,
						onSave: handleSave,
						onCancel: () => setEditing(null)
					})]
				}),
				myCourses.length === 0 && !editing ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "empty-state",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BookOpen, { size: 35 }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Your first course is waiting" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Hit \"New course\" to start building. Your submission will go to the administrator for approval before it appears in the catalogue." })
					]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "panel",
					style: {
						padding: 0,
						overflow: "hidden"
					},
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "table-scroll",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("table", {
							className: "data-table",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Course" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Category" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Status" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Lessons" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Questions" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Students" }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("th", { children: "Actions" })
							] }) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tbody", { children: myCourses.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("td", { children: [
									c.image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
										src: c.image,
										alt: "",
										style: {
											width: 36,
											height: 28,
											objectFit: "cover",
											borderRadius: 4,
											marginRight: 8,
											verticalAlign: "middle",
											display: "inline"
										},
										onError: (e) => {
											const el = e.target;
											const fb = categoryImages[c.category];
											if (fb && el.src !== fb) el.src = fb;
											else el.style.display = "none";
										}
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: c.title }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("small", { children: [
										c.difficulty,
										" · ",
										c.duration,
										"h"
									] })
								] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: c.category }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: `status ${c.status}`,
									children: c.status
								}) }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: c.lessons.length }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: c.questions.length }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: c.students.toLocaleString() }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "row-actions",
									children: [
										c.status === "approved" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
											to: "/course/$courseId",
											params: { courseId: c.id },
											className: "btn",
											title: "Preview",
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { size: 13 })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											className: "btn",
											title: "Edit",
											onClick: () => setEditing(c),
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Pencil, { size: 13 })
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											className: "btn",
											title: "Delete",
											style: { color: "var(--destructive)" },
											onClick: () => {
												if (confirm(`Delete "${c.title}"?`)) hub.removeCourse(c.id).catch((err) => toast.error(err instanceof Error ? err.message : "Course could not be deleted."));
											},
											children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Trash2, { size: 13 })
										}),
										c.status === "rejected" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											className: "btn",
											title: "See feedback",
											onClick: () => setExpanded(expanded === c.id ? null : c.id),
											children: expanded === c.id ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronUp, { size: 13 }) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { size: 13 })
										})
									]
								}) })
							] }), c.status === "rejected" && expanded === c.id && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("tr", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("td", {
								colSpan: 7,
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "notice",
									style: { margin: 0 },
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Reviewer feedback:" }),
										" ",
										c.rejection
									]
								})
							}) })] }, c.id)) })]
						})
					})
				})
			]
		})
	});
}
//#endregion
export { Instructor as component };
