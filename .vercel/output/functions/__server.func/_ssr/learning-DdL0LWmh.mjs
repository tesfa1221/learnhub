import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { u as useHub } from "./store-BVsNh4qp.mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-DhbtiZMy~users-CZobhvuc~signup-0b4ApxDi~settings-B8k3I3~htp89wm7+[...].mjs";
import { c as Empty, l as LearningCard, p as Shell, t as Access, u as PageHeading } from "./shared-BYu-Ee4u.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/learning-DdL0LWmh.js
var import_jsx_runtime = require_jsx_runtime();
function Learning() {
	const hub = useHub();
	const courses = hub.courses.filter((c) => hub.myEnrolled.includes(c.id));
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Access, {
		role: "student",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Shell, {
			title: "My learning",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(PageHeading, {
				title: "Your learning, your pace.",
				description: "Every lesson is a step toward the person you want to become.",
				action: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
					to: "/courses",
					className: "btn primary",
					children: "Explore courses"
				})
			}), courses.length ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "learning-grid",
				children: courses.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(LearningCard, { course: c }, c.id))
			}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Empty, {
				title: "Your journey is just beginning",
				text: "Enroll in a course that sparks your curiosity."
			})]
		})
	});
}
//#endregion
export { Learning as component };
