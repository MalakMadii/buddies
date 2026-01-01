import React from "react"

const FeatureItem = ({ icon, part1, part2 }) => {
	return (
		<div className="FeatureItem">
			<img src={icon} class="icon" />

			<div className="name">
				<div className="part1">{part1}</div>
				<div className="part2">{part2}</div>
			</div>
		</div>
	)
}

export default FeatureItem
