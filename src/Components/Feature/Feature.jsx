import React from "react"
import FeatureItem from "../FeatureItem/FeatureItem"

const Feature = () => {
	const feature = [
		{
			id: 1,
			icon: "./Images/location.png",
			part1: "Live",
			part2: "Tracking"
		},
		{
			id: 2,
			icon: "./Images/distance.png",
			part1: "Unlimited",
			part2: "Distance"
		},
		{
			id: 3,
			icon: "./Images/fence.png",
			part1: "Virtual",
			part2: "Fencing"
		},
		{
			id: 4,
			icon: "./Images/health-care.png",
			part1: "Health",
			part2: " Alerts"
		},
		{
			id: 5,
			icon: "./Images/activity-tracker.png",
			part1: "Activity",
			part2: "Monitor"
		},
		{
			id: 6,
			icon: "./Images/security.png",
			part1: "IP67 Water",
			part2: "& Dust Proof"
		},
		{
			id: 7,
			icon: "./Images/alarm.png",
			part1: "Low Electric",
			part2: "Alarm"
		},
		{
			id: 8,
			icon: "./Images/telecommunication.png",
			part1: "Remote Voice",
			part2: "Call"
		}
	]

	return (
		<div className="Feature">
			{feature?.map((v, k) => (
				<FeatureItem
					id={v?.id}
					icon={v?.icon}
					part1={v?.part1}
					part2={v?.part2}
				/>
			))}
		</div>
	)
}

export default Feature
