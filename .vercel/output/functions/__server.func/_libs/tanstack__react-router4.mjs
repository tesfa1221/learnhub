import { i as useRouter } from "./@tanstack/react-router~server-BHsSmOWn~router-DhbtiZMy~users-CZobhvuc~signup-0b4ApxDi~gzhaq19m+[...].mjs";
import "./@tanstack/react-router~server-BHsSmOWn~router-DhbtiZMy~users-CZobhvuc~settings-B8k3I3~jf2p184g+[...].mjs";
import "./tanstack__react-router2.mjs";
//#region node_modules/@tanstack/react-router/dist/esm/useRouterState.js
/**
* Subscribe to the router's state store with optional selection and
* structural sharing for render optimization.
*
* Options:
* - `select`: Project the full router state to a derived slice
* - `structuralSharing`: Replace-equal semantics for stable references
* - `router`: Read state from a specific router instance instead of context
*
* @returns The selected router state (or the full state by default).
* @link https://tanstack.com/router/latest/docs/framework/react/api/router/useRouterStateHook
*/
function useRouterState(opts) {
	const contextRouter = useRouter({ warn: opts?.router === void 0 });
	const router = opts?.router || contextRouter;
	{
		const state = router.stores.__store.get();
		return opts?.select ? opts.select(state) : state;
	}
}
//#endregion
export { useRouterState as t };
