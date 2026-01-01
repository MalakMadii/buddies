import React from "react"
import Description from "../Description/Description"
import AboutItem from "../AboutItem/AboutItem"
import Title from "../Title/Title"

const About = () => {
	const about = [
		{
			id: 1,
			icon: "./Images/cardiogram.png",
			name: "Health & Activity",
			description:
				" The Tracker will send alerts to the App about changes in activity levels, like if your pet is sleeping too much or not enough, or changes in steps per day, helping you keep an eye on your pet’s well-being."
		},
		{
			id: 2,
			icon: "./Images/Group 16.png",
			name: "GPS Tracking",
			description:
				"The tracker allows you to see your pet's location in real-time on the app. This feature is especially useful if your pet wanders off, as it helps you to quickly find out where they are and follow their path."
		}
	]
	return (
		<div className="About">
			<img src="./Images/map-phone.jpg" class="map" />

			<div className="info">
				<div className="head">
					<Title
						title={"Everything You Need To Know About Your Pet"}
					/>
				</div>

				{about?.map((v, k) => (
					<AboutItem
						icon={v?.icon}
						id={v?.id}
						name={v?.name}
						description={v?.description}
					/>
				))}
			</div>
		</div>
	)
}

export default About
