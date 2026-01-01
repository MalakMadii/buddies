import React from "react"

const Footer = () => {
	return (
		<div className="Footer">
			<img src="./Images/Buddy.PNG" class="logo" />

			<div className="menu-1">
				<div className="list">The Collar</div>
				<div className="list">How It Works</div>
			</div>

			<div className="menu-2">
				<div className="list">The App</div>
				<div className="list">Support</div>
			</div>

			<div className="social-media">
				<div className="name">Stay Connected</div>
				<div className="icons">
					<img src="./Images/facebook.png" class="icon" />
					<img src="./Images/insta1.png" class="icon" />
					<img src="./Images/linkedin.png" class="icon" />
					<img src="./Images/twitter.png" class="icon" />
				</div>
			</div>

			<img src="./Images/Group 211.png" class="mssg" />
		</div>
	)
}

export default Footer
