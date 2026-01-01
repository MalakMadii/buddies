import React from "react"
import Title from "../../Components/Title/Title"
import Description from "../Description/Description"

const Hero = () => {
	return (
		<div className="Hero">
			<img src="./Images/Forest.png" class="image" />
			<div className="info">
				<Title
					title={"TRACK YOUR PET FROM ANYWHERE AT ANYTIME."}
					class="title-1"
				/>

				<div className="desc">
					<Description
						description={
							"Give your pet the freedom they desperately need. Keep track of their location, activity & overall health whenever and wherever you are."
						}
					/>
				</div>
			</div>
		</div>
	)
}

export default Hero
