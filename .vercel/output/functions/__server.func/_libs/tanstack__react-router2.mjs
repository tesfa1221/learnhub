import { r as __toESM } from "../_runtime.mjs";
import { n as require_react } from "./react+react-dom.mjs";
import { g as invariant, i as useRouter, j as replaceEqualDeep, n as dummyMatchContext, r as matchContext } from "./@tanstack/react-router~server-BHsSmOWn~router-DhbtiZMy~users-CZobhvuc~signup-0b4ApxDi~gzhaq19m+[...].mjs";
import "./@tanstack/react-router~server-BHsSmOWn~router-DhbtiZMy~users-CZobhvuc~settings-B8k3I3~jf2p184g+[...].mjs";
//#region node_modules/@tanstack/react-router/dist/esm/useMatch.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function useStructuralSharing(opts, router) {
	const previousResult = import_react.useRef();
	return (slice) => {
		const selected = opts?.select ? opts.select(slice) : slice;
		if (opts?.structuralSharing ?? router.options.defaultStructuralSharing) return previousResult.current = replaceEqualDeep(previousResult.current, selected);
		return selected;
	};
}
/**
* Read and select the nearest or targeted route match.
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/useMatchHook
*/
function useMatch(opts) {
	const router = useRouter();
	const nearestRouteId = import_react.useContext(opts.from ? dummyMatchContext : matchContext);
	const routeId = opts.from ?? nearestRouteId;
	const matchStore = router.stores.getMatchStore(routeId);
	{
		const match = matchStore.get();
		if (!match) {
			if (opts.shouldThrow ?? true) invariant();
			return;
		}
		return opts.select ? opts.select(match) : match;
	}
}
//#endregion
export { useStructuralSharing as n, useMatch as t };
