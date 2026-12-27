import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { u as useHub } from "./store-BVsNh4qp.mjs";
import { c as Empty, p as Shell, r as CourseCard, t as Access, u as PageHeading } from "./shared-BYu-Ee4u.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/saved-Z4eWStBo.js
var import_jsx_runtime = require_jsx_runtime();
function Saved() {
	const hub = useHub();
	const courses = hub.courses.filter((c) => hub.favorites.includes(c.id) && c.status === "approved");
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Access, {
		role: "student",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
			title: "Saved courses",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
				title: "For your next chapter.",
				description: "Good things are worth coming back to. Your saved courses, all in one place."
			}), courses.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "course-grid",
				children: courses.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CourseCard, { course: c }, c.id))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
				title: "A space for future possibilities",
				text: "Tap the heart on any course to keep it here for later."
			})]
		})
	});
}
//#endregion
export { Saved as component };
