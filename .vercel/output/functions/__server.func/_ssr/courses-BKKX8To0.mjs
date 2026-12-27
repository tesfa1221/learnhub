import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { r as categories, u as useHub } from "./store-BVsNh4qp.mjs";
import { s as Search } from "../_libs/lucide-react5.mjs";
import { t as PublicNav } from "./PublicNav-CKADERrm.mjs";
import { c as Empty, n as Choice, p as Shell, r as CourseCard, u as PageHeading } from "./shared-BYu-Ee4u.mjs";
import { t as Route } from "./courses-D1qQd3Zu.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/courses-BKKX8To0.js
var import_jsx_runtime = require_jsx_runtime();
function CatalogueInner() {
	const hub = useHub();
	const search = Route.useSearch();
	const navigate = Route.useNavigate();
	function set(key, value) {
		navigate({
			to: ".",
			search: (prev) => ({
				...prev,
				[key]: value,
				page: 1
			}),
			replace: true
		});
	}
	let courses = hub.courses.filter((c) => c.status === "approved" && (!search.q || `${c.title} ${c.description} ${c.instructor}`.toLowerCase().includes(search.q.toLowerCase())) && (!search.category || search.category === "All courses" || c.category === search.category) && (!search.difficulty || search.difficulty === "All levels" || c.difficulty === search.difficulty) && c.rating >= Number(search.rating ?? 0));
	courses = [...courses].sort((a, b) => search.sort === "Highest rated" ? b.rating - a.rating : search.sort === "Title A–Z" ? a.title.localeCompare(b.title) : search.sort === "Shortest first" ? a.duration - b.duration : b.students - a.students);
	const max = Math.max(1, Math.ceil(courses.length / 9));
	const page = Math.max(1, Math.min(search.page ?? 1, max));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
			eyebrow: "FOLLOW YOUR CURIOSITY",
			title: "What will you learn next?",
			description: "A new skill, a fresh perspective, a world of possibilities."
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "filter-bar",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "search-field",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Search, { size: 17 }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
						"aria-label": "Search courses",
						placeholder: "Search courses, skills, or instructors...",
						value: search.q ?? "",
						onChange: (e) => set("q", e.target.value)
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
					label: "Difficulty",
					value: search.difficulty ?? "All levels",
					onChange: (v) => set("difficulty", v),
					options: [
						"All levels",
						"Beginner",
						"Intermediate",
						"Advanced"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
					label: "Minimum rating",
					value: search.rating ?? "0",
					onChange: (v) => set("rating", v),
					options: [
						"0",
						"4",
						"4.5",
						"4.8"
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Choice, {
					label: "Sort courses",
					value: search.sort ?? "Most popular",
					onChange: (v) => set("sort", v),
					options: [
						"Most popular",
						"Highest rated",
						"Title A–Z",
						"Shortest first"
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "category-chips",
			children: ["All courses", ...categories].map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				className: `chip ${(search.category ?? "All courses") === c ? "selected" : ""}`,
				onClick: () => set("category", c),
				children: c
			}, c))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "results-count",
			children: [courses.length, " courses to spark your next chapter"]
		}),
		courses.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "course-grid",
			children: courses.slice((page - 1) * 9, page * 9).map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CourseCard, { course: c }, c.id))
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "pagination",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn",
					disabled: page === 1,
					onClick: () => void navigate({
						to: ".",
						search: (prev) => ({
							...prev,
							page: page - 1
						})
					}),
					children: "Previous"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "btn",
					children: [
						page,
						" / ",
						max
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					className: "btn",
					disabled: page >= max,
					onClick: () => void navigate({
						to: ".",
						search: (prev) => ({
							...prev,
							page: page + 1
						})
					}),
					children: "Next"
				})
			]
		})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
			title: "No courses found",
			text: "Try another search, category, or difficulty level."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
			className: "btn",
			onClick: () => void navigate({
				to: ".",
				search: {}
			}),
			children: "Clear filters"
		})] })
	] });
}
function Catalogue() {
	const hub = useHub();
	if (!hub.ready) return null;
	if (!hub.user) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "public-page",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PublicNav, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			style: {
				maxWidth: 1200,
				margin: "0 auto",
				padding: "40px 28px"
			},
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CatalogueInner, {})
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Shell, {
		title: "Explore courses",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CatalogueInner, {})
	});
}
//#endregion
export { Catalogue as component };
