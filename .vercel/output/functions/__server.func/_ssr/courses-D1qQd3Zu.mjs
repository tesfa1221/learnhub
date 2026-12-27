import { c as metadata } from "./store-BVsNh4qp.mjs";
import { n as createFileRoute, t as lazyRouteComponent } from "../_libs/@tanstack/react-router~router-DhbtiZMy~quiz._courseId-C_nW212P~learn._courseId-rPoXiF~fqo8twjd+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/courses-D1qQd3Zu.js
var $$splitComponentImporter = () => import("./courses-BKKX8To0.mjs");
var Route = createFileRoute("/courses")({
	validateSearch: (s) => ({
		...typeof s["q"] === "string" ? { q: s["q"] } : {},
		...typeof s["category"] === "string" ? { category: s["category"] } : {},
		...typeof s["difficulty"] === "string" ? { difficulty: s["difficulty"] } : {},
		...typeof s["sort"] === "string" ? { sort: s["sort"] } : {},
		...typeof s["rating"] === "string" ? { rating: s["rating"] } : {},
		...typeof s["page"] === "number" ? { page: s["page"] } : {}
	}),
	head: () => metadata("Explore courses"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
