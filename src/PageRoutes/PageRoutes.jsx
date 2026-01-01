// import useRouterScroll from "../hooks/useRouterScroll"
// import { useSetAtom } from "jotai"
// import { atomMenu } from "../atoms/atoms"
// import { useEffect } from "react"

import { Route, Routes } from "react-router"
import PageHome from "../Page/PageHome/PageHome"
import HowItWorks from "../Components/HowItWorks/HowItWorks,"
import Tracking from "../Components/Tracking/Tracking"
import Wrapper from "../Components/Wrapper/Wrapper"
import Wrapper2 from "../Components/Wrapper2/Wrapper2"
import Wrapper3 from "../Components/Wrapper3/Wrapper3"
import ShoppingCart from "../Components/ShoppingCart/ShoppingCart"

export const PageRoutes = () => {
	// const displayLocation = useRouterScroll()
	// const setMenu = useSetAtom(atomMenu)
	// useEffect(() => {
	// 	setMenu(false)
	// }, [displayLocation.pathname])
	const routeMap = [
		{
			path: "/",
			element: <PageHome />
		},

		{
			path: "/how-it-works",
			element: <Wrapper />
		},

		{
			path: "/the-collar",
			element: <Wrapper2 />,
			children: [
				{
					path: "shopping-cart",
					element: <ShoppingCart />
				}
			]
		},

		{
			path: "/the-app",
			element: <Wrapper3 />
		},

		{
			path: "/shopping-cart",
			element: <ShoppingCart />
		}

		// {
		// 	path: "/address-book",
		// 	element: <PageAddressBook />,
		// 	children: [
		// 		{
		// 			path: "select-location",
		// 			element: <PageSelectLocation />
		// 		}
		// 	]
		// }
	]

	const createRouteMap = (routeMap) => {
		return routeMap.map((v) => (
			<Route key={v.path} path={v.path} element={v.element}>
				{!!v.children && createRouteMap(v.children)}
			</Route>
		))
	}

	return <Routes>{createRouteMap(routeMap)}</Routes>
}

export default PageRoutes
