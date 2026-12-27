import { c as metadata } from "./store-BVsNh4qp.mjs";
import { n as createFileRoute, t as lazyRouteComponent } from "../_libs/@tanstack/react-router~router-DhbtiZMy~quiz._courseId-C_nW212P~learn._courseId-rPoXiF~fqo8twjd+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/learn._courseId-d4qE0Cxt.js
var $$splitComponentImporter = () => import("./learn._courseId-rPoXiF6W.mjs");
var Route = createFileRoute("/learn/$courseId")({
	validateSearch: (s) => typeof s["lesson"] === "number" ? { lesson: s["lesson"] } : {},
	head: () => metadata("Learning room"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
