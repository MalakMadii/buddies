import React from "react"
import Description from "../Description/Description"

const Tracking = () => {
	return (
		<div className="Tracking">
			<div className="head">THE SMARTEST TECH EVER BUILT FOR A PET</div>

			<div className="holder">
				<div className="title">GPS Tracking</div>

				<Description
					description={
						"The tracker has it’s own GPS. This allows you to see your pet’s location in real-time  the app even when you’re pet is not within close proximity to your phone. This means you can track them wherever you are, even when you’re out of country"
					}
				/>
			</div>
		</div>
	)
}

export default Tracking
