import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { l as recommend, u as useHub } from "./store-BVsNh4qp.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-DhbtiZMy~users-CZobhvuc~signup-0b4ApxDi~settings-B8k3I3~htp89wm7+[...].mjs";
import { t as GraduationCap } from "../_libs/lucide-react.mjs";
import { t as ArrowRight } from "../_libs/lucide-react4.mjs";
import { m as Clock, r as Sparkles, y as ArrowUpRight } from "../_libs/lucide-react5.mjs";
import { a as Award, i as BookOpen } from "../_libs/lucide-react6.mjs";
import { n as Target, t as TrendingUp } from "../_libs/lucide-react17.mjs";
import { f as SectionHeading, l as LearningCard, p as Shell, r as CourseCard, t as Access, u as PageHeading } from "./shared-BYu-Ee4u.mjs";
import { n as Goals, r as Heatmap, t as ActivityChart } from "./charts-C0AWMDJX.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/dashboard-Bd1VPyq-.js
var import_jsx_runtime = require_jsx_runtime();
function formatDate(d) {
	return d.toLocaleDateString("en-US", {
		weekday: "long",
		year: "numeric",
		month: "long",
		day: "numeric"
	});
}
function Dashboard() {
	const hub = useHub();
	const user = hub.user;
	const today = formatDate(/* @__PURE__ */ new Date());
	const enrolled = hub.courses.filter((c) => hub.myEnrolled.includes(c.id));
	const recs = user ? recommend(user, hub.courses, hub.interactions, hub.myEnrolled, hub.weights.cf, hub.weights.cbf, 3) : [];
	const certs = enrolled.filter(hub.certified).length;
	const learningHours = (hub.courses.flatMap((c) => c.lessons).filter((l) => hub.myCompleted.includes(l.id)).reduce((s, l) => s + l.duration, 0) / 60).toFixed(1);
	if (user?.role !== "student") {
		const publishedCourses = hub.courses.filter((c) => c.status === "approved");
		const pendingCourses = hub.courses.filter((c) => c.status === "pending");
		hub.courses.filter((c) => user?.role === "instructor" ? c.instructorId === user.id : true);
		return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
				title: `Welcome back, ${user?.name.split(" ")[0] ?? "learner"} 👋`,
				description: "A clear view of your learning community.",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "date-label",
					children: today
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hero-banner",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "hero-eyebrow",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 14 }), "YOUR WORKSPACE, AT A GLANCE"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
						"Help great learning",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"happen."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Make an impact, one course at a time." }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: user?.role === "instructor" ? "/instructor" : "/admin",
						className: "btn lime",
						children: [
							"Open ",
							user?.role === "instructor" ? "course studio" : "administration",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { size: 16 })
						]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "hero-symbol",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 118 })
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "stats-grid",
				children: [
					[
						BookOpen,
						"Total courses",
						hub.courses.length
					],
					[
						Target,
						"Published courses",
						publishedCourses.length
					],
					[
						Clock,
						"Pending review",
						pendingCourses.length
					],
					[
						Award,
						"Active learners",
						hub.users.filter((u) => u.role === "student" && u.active).length
					]
				].map(([Icon, label, value]) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "stat-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "stat-icon",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { size: 19 })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: label }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: value })
					]
				}, label))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "dashboard-bottom",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityChart, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heatmap, {})]
			})
		] });
	}
	const stats = [
		{
			icon: BookOpen,
			label: "Courses enrolled",
			value: enrolled.length.toString(),
			detail: "Your learning journey",
			color: "mint"
		},
		{
			icon: Clock,
			label: "Learning hours",
			value: learningHours,
			detail: "Actual completed lesson time",
			color: "purple"
		},
		{
			icon: Award,
			label: "Certificates earned",
			value: certs.toString().padStart(2, "0"),
			detail: "Milestones worth celebrating",
			color: "peach"
		},
		{
			icon: Target,
			label: "Lessons completed",
			value: hub.myCompleted.length.toString(),
			detail: "Keep the momentum going",
			color: "blue"
		}
	];
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
			title: `Welcome back, ${user.name.split(" ")[0]} 👋`,
			description: "A little progress every day adds up to something great.",
			action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "date-label",
				children: today
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "hero-banner",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hero-copy",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "hero-eyebrow",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "tiny-dot" }), " YOUR NEXT CHAPTER STARTS HERE"]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", { children: [
						"Big ambitions.",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"Small steps. ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "Real progress." })
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
						"Build the skills for the future you imagine.",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						"Let's make today a learning day."
					] }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
						to: "/courses",
						className: "btn lime",
						children: ["Explore courses", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowUpRight, { size: 17 })]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "hero-illustration",
				"aria-hidden": "true",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "orbit orbit-one" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "orbit orbit-two" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "floating-spark",
						children: "✦"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "floating-spark second",
						children: "✧"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "book book-back" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "book book-front",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "book-emblem",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(GraduationCap, { size: 49 })
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "book-lines" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("b", { children: [
								"never stop",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"learning."
							] })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "floating-pill",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { size: 16 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "A better you, every day" })]
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "stats-grid",
			children: stats.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "stat-card",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "stat-top",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: `stat-icon ${s.color}`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(s.icon, { size: 18 })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "stat-more",
							children: "↗"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: s.label }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: s.value }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: s.detail })
				]
			}, s.label))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "dashboard-section",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
				title: "Continue learning",
				description: "Pick up where you left off. You're doing great.",
				link: "/learning",
				linkText: "My learning"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "learning-grid",
				children: enrolled.slice(0, 2).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LearningCard, { course: c }, c.id))
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "dashboard-section",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeading, {
					title: "Made for your curious mind",
					description: "Your interests. Your goals. Your next favourite course.",
					link: "/courses",
					linkText: "Explore recommendations"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "recommendation-label",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 13 }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Picked for you by our hybrid recommendation engine" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "personalized-tag",
							children: "PERSONALIZED"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "course-grid",
					children: recs.map((r) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CourseCard, {
						course: r.course,
						reason: r.reason
					}, r.course.id))
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "dashboard-bottom",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ActivityChart, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Goals, {})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Heatmap, {}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "inspiration",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "\"" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: ["Learning is not a race. It's a journey that's entirely yours.", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "KEEP SHOWING UP. YOUR FUTURE SELF WILL THANK YOU." })] }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Sparkles, { size: 24 })
			]
		})
	] });
}
function DashboardPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Access, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Dashboard, {}) });
}
//#endregion
export { DashboardPage as component };
