import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "../_libs/react+react-dom.mjs";
import { t as require_jsx_runtime } from "../_libs/react.mjs";
import { t as Toaster } from "../_libs/sonner.mjs";
import { c as metadata, n as DemoProvider } from "./store-BVsNh4qp.mjs";
import { i as useRouter } from "../_libs/@tanstack/react-router~server-BHsSmOWn~router-DhbtiZMy~users-CZobhvuc~signup-0b4ApxDi~gzhaq19m+[...].mjs";
import { t as Link } from "../_libs/@tanstack/react-router~router-DhbtiZMy~users-CZobhvuc~signup-0b4ApxDi~settings-B8k3I3~htp89wm7+[...].mjs";
import { n as Outlet } from "../_libs/@tanstack/react-router~server-BHsSmOWn~router-DhbtiZMy+[...].mjs";
import { n as HeadContent, r as createRouter, t as Scripts } from "../_libs/@tanstack/react-router~router-DhbtiZMy+[...].mjs";
import { n as createFileRoute, r as createRootRouteWithContext, t as lazyRouteComponent } from "../_libs/@tanstack/react-router~router-DhbtiZMy~quiz._courseId-C_nW212P~learn._courseId-rPoXiF~fqo8twjd+[...].mjs";
import { t as Route$16 } from "./course._courseId-CjYkhdCN.mjs";
import { t as Route$17 } from "./courses-D1qQd3Zu.mjs";
import { t as Route$18 } from "./learn._courseId-d4qE0Cxt.mjs";
import { t as Route$19 } from "./quiz._courseId-D-WTp0k5.mjs";
import { t as Route$20 } from "./verify-BCuButU2.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-DhbtiZMy.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-C04rdQRJ.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
	const stack = error instanceof Error ? error.stack : void 0;
	window.__lovableReportRuntimeError?.({
		message: describeThrown(error),
		...stack !== void 0 && { stack },
		filename: window.location.pathname
	});
}
var MAX_SERIALIZED_LENGTH = 2e3;
function describeThrown(error) {
	if (error instanceof Response) return `Response ${error.status}${error.url ? ` at ${error.url}` : ""}`;
	if (error instanceof Error) return error.message;
	if (typeof error === "string") return error;
	const { message } = error ?? {};
	if (typeof message === "string" && message.length > 0) return message;
	try {
		return JSON.stringify(error)?.slice(0, MAX_SERIALIZED_LENGTH) ?? String(error);
	} catch {
		return String(error);
	}
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$15 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "LearnHub — Your next chapter" },
			{
				name: "description",
				content: "A personal learning journey. Discover courses, build new skills, and track your progress with LearnHub."
			},
			{
				name: "author",
				content: "Lovable"
			},
			{
				property: "og:title",
				content: "LearnHub — Your next chapter"
			},
			{
				property: "og:description",
				content: "A personal learning journey. Discover courses, build new skills, and track your progress with LearnHub."
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:site",
				content: "@Lovable"
			}
		],
		links: [
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "icon",
				href: "/favicon.svg",
				type: "image/svg+xml"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;450;500;550;600;650;700&family=Manrope:wght@400;500;600;650;700;750;800&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$15.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(DemoProvider, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Toaster, {
			richColors: true,
			position: "bottom-right"
		})] })
	});
}
var $$splitComponentImporter$14 = () => import("./routes-bTLyjGLK.mjs");
var Route$14 = createFileRoute("/")({
	head: () => metadata("Learn anything. Grow everywhere."),
	component: lazyRouteComponent($$splitComponentImporter$14, "component")
});
var $$splitComponentImporter$13 = () => import("./about-B1eHLNm8.mjs");
var Route$13 = createFileRoute("/about")({
	head: () => metadata("About LearnHub"),
	component: lazyRouteComponent($$splitComponentImporter$13, "component")
});
var $$splitComponentImporter$12 = () => import("./admin-DRpabfzF.mjs");
var Route$12 = createFileRoute("/admin")({
	head: () => metadata("Course approvals"),
	component: lazyRouteComponent($$splitComponentImporter$12, "component")
});
var $$splitComponentImporter$11 = () => import("./analytics-BAbo14ec.mjs");
var Route$11 = createFileRoute("/analytics")({
	head: () => metadata("Analytics"),
	component: lazyRouteComponent($$splitComponentImporter$11, "component")
});
var $$splitComponentImporter$10 = () => import("./certificates-BQijQk5j.mjs");
var Route$10 = createFileRoute("/certificates")({
	head: () => metadata("Certificates"),
	component: lazyRouteComponent($$splitComponentImporter$10, "component")
});
var $$splitComponentImporter$9 = () => import("./dashboard-Bd1VPyq-.mjs");
var Route$9 = createFileRoute("/dashboard")({
	head: () => metadata("Overview"),
	component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
var $$splitComponentImporter$8 = () => import("./instructor-gW35ru3r.mjs");
/** Uploads through the backend when API mode is on; returns null when the caller must fall back. */
var Route$8 = createFileRoute("/instructor")({
	head: () => metadata("Course studio"),
	component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
var $$splitComponentImporter$7 = () => import("./learning-DdL0LWmh.mjs");
var Route$7 = createFileRoute("/learning")({
	head: () => metadata("My learning"),
	component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
var $$splitComponentImporter$6 = () => import("./login-BLzSFQ71.mjs");
var Route$6 = createFileRoute("/login")({
	head: () => metadata("Sign in"),
	component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
var $$splitComponentImporter$5 = () => import("./pricing-snjv5pAv.mjs");
var Route$5 = createFileRoute("/pricing")({
	head: () => metadata("Pricing"),
	component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
var $$splitComponentImporter$4 = () => import("./recommendations-BB8r6aqk.mjs");
var Route$4 = createFileRoute("/recommendations")({
	head: () => metadata("Recommendation engine"),
	component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
var $$splitComponentImporter$3 = () => import("./saved-Z4eWStBo.mjs");
var Route$3 = createFileRoute("/saved")({
	head: () => metadata("Saved courses"),
	component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
var $$splitComponentImporter$2 = () => import("./settings-B8k3I3id.mjs");
var Route$2 = createFileRoute("/settings")({
	head: () => metadata("Settings"),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./signup-0b4ApxDi.mjs");
var Route$1 = createFileRoute("/signup")({
	head: () => metadata("Create your account"),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./users-CZobhvuc.mjs");
var Route = createFileRoute("/users")({
	head: () => metadata("User management"),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var rootRouteChildren = {
	IndexRoute: Route$14.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$15
	}),
	AboutRoute: Route$13.update({
		id: "/about",
		path: "/about",
		getParentRoute: () => Route$15
	}),
	AdminRoute: Route$12.update({
		id: "/admin",
		path: "/admin",
		getParentRoute: () => Route$15
	}),
	AnalyticsRoute: Route$11.update({
		id: "/analytics",
		path: "/analytics",
		getParentRoute: () => Route$15
	}),
	CertificatesRoute: Route$10.update({
		id: "/certificates",
		path: "/certificates",
		getParentRoute: () => Route$15
	}),
	CoursesRoute: Route$17.update({
		id: "/courses",
		path: "/courses",
		getParentRoute: () => Route$15
	}),
	DashboardRoute: Route$9.update({
		id: "/dashboard",
		path: "/dashboard",
		getParentRoute: () => Route$15
	}),
	InstructorRoute: Route$8.update({
		id: "/instructor",
		path: "/instructor",
		getParentRoute: () => Route$15
	}),
	LearningRoute: Route$7.update({
		id: "/learning",
		path: "/learning",
		getParentRoute: () => Route$15
	}),
	LoginRoute: Route$6.update({
		id: "/login",
		path: "/login",
		getParentRoute: () => Route$15
	}),
	PricingRoute: Route$5.update({
		id: "/pricing",
		path: "/pricing",
		getParentRoute: () => Route$15
	}),
	RecommendationsRoute: Route$4.update({
		id: "/recommendations",
		path: "/recommendations",
		getParentRoute: () => Route$15
	}),
	SavedRoute: Route$3.update({
		id: "/saved",
		path: "/saved",
		getParentRoute: () => Route$15
	}),
	SettingsRoute: Route$2.update({
		id: "/settings",
		path: "/settings",
		getParentRoute: () => Route$15
	}),
	SignupRoute: Route$1.update({
		id: "/signup",
		path: "/signup",
		getParentRoute: () => Route$15
	}),
	UsersRoute: Route.update({
		id: "/users",
		path: "/users",
		getParentRoute: () => Route$15
	}),
	VerifyRoute: Route$20.update({
		id: "/verify",
		path: "/verify",
		getParentRoute: () => Route$15
	}),
	CourseCourseIdRoute: Route$16.update({
		id: "/course/$courseId",
		path: "/course/$courseId",
		getParentRoute: () => Route$15
	}),
	LearnCourseIdRoute: Route$18.update({
		id: "/learn/$courseId",
		path: "/learn/$courseId",
		getParentRoute: () => Route$15
	}),
	QuizCourseIdRoute: Route$19.update({
		id: "/quiz/$courseId",
		path: "/quiz/$courseId",
		getParentRoute: () => Route$15
	})
};
var routeTree = Route$15._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	const queryClient = new QueryClient();
	return createRouter({
		routeTree,
		context: { queryClient },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
