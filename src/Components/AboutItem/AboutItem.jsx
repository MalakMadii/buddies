import React from "react"
import Description from "../Description/Description"

const AboutItem = ({ icon, name, description }) => {
	return (
		<div className="AboutItem">
			<div className="img-name">
				<img src={icon} class="icon" />
				<div className="name">{name}</div>
			</div>

			<div className="desc">
				<Description description={description} />
			</div>
		</div>
	)
}

export default AboutItem
