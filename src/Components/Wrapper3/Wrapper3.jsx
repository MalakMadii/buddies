import React from "react"
import AppHero from "../AppHero/AppHero"
import AllInfo from "../AllInfo/AllInfo"
import AppSubscription from "../AppSubscription/AppSubscription"
import AppCart from "../AppCart/AppCart"
import AppAccount from "../AppAccount/AppAccount"

const Wrapper3 = () => {
	return (
		<div className="Wrapper3">
			<AppHero />
			<AllInfo />
			<AppSubscription />
			<AppCart />
			<AppAccount />
		</div>
	)
}

export default Wrapper3
