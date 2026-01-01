import React from "react"
import Description from "../Description/Description"
import Title from "../Title/Title"

const AppHero = () => {
	return (
		<div className="AppHero">
			<img src="./Images/map-phone.jpg" class="image" />

			<div className="all">
				<Title title={"YOU APP-SOLUTELY NEED TO DOWNLOAD IT"} />
				<Description
					description={
						"Track your pet on the go from anywhere, at any time from your own mobile phone."
					}
				/>

				<div className="holder">
					<img src="./Images/Group 204.png" class="phone" />
					<img src="./Images/Group 202.png" class="phone" />
				</div>
			</div>
		</div>
	)
}

export default AppHero
