import React from "react"
import CollarHero from "../CollarHero/CollarHero"
import CollarTrack from "../CollarTrack/CollarTrack"
import CollarSwiper from "../CollarSwiper/CollarSwiper"
import { Outlet } from "react-router"

const Wrapper2 = () => {
	return (
		<div className="Wrapper2">
			<CollarHero />
			<CollarTrack />
			<CollarSwiper />
			<Outlet />
		</div>
	)
}

export default Wrapper2
