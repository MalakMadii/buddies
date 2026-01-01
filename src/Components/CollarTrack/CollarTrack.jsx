import React from "react"
import Description from "../Description/Description"
import Title from "../Title/Title"

const CollarTrack = () => {
	return (
		<div className="CollarTrack">
			<Title title={"TRACK YOUR PET OVER ANY DISTANCE"} />

			<Description
				description={
					"Tack the location of your pet over any distance! This means the tracker is not restricted by a specific range or proximity to a base station; it can function nationwide or even globally"
				}
			/>
		</div>
	)
}

export default CollarTrack
