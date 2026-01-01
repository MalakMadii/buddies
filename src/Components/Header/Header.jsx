import React from "react"
import { Link } from "react-router-dom"

const Header = () => {
	return (
		<div className="Header">
			<img src="./Images/Buddy.PNG" class="logo" />

			<div className="menu">
				<Link to={`/how-it-wOrks`} className="list">
					How It Works
				</Link>

				<Link to={`/the-collar`} className="list">
					The Collar
				</Link>

				<Link to={`/the-app`} className="list">
					The App
				</Link>
			</div>
			<div className="button-holder">
				<Link to={`/shopping-cart`} className="shop">
					Shop
				</Link>
			</div>
		</div>
	)
}

export default Header
