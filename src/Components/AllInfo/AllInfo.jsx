import React from "react"
import AllInfoItem from "../AllInfoItem/AllInfoItem"

const AllInfo = () => {
	const allinfo = [
		{
			id: 1,
			image: "./Images/Group 212.png",
			title: "TRACK THEM LIVE FROM THE APP",
			description:
				"See your pet’s location in real-time on your app. As your pet moves, the tracker continuously updates their position, so you can watch their movements with no delays. This feature is especially useful if your pet wanders off, as it helps you to quickly find out where they are and follow their path."
		},
		{
			id: 2,
			image: "./Images/Group 213.png",
			title: "TRACK THEIR HEALTH",
			description:
				"Get notifications sent to the app about potential health issues with your pet. These alerts can include changes in activity levels that might indicate stress or discomfort, i.e. sleeping too much or not enough or changes in steps per day."
		},
		{
			id: 3,
			image: "./Images/Group 214.png",
			title: "SAVE THEIR LOCATION HISTORY",
			description:
				"Keep a record of all the places your pet has been for up to 90 days. You can look back at this data anytime to see where your pet went on specific days and times. This is helpful if you want to check on your pet’s past locations, such as where they wander most frequently or how far they go from home."
		},
		{
			id: 4,
			image: "./Images/Group 215.png",
			title: "STORE A LIST OF EMERGENCY CONTACTS",
			description:
				"Store a list of phone numbers/contacts that on the tracker’s system. These numbers are important because they can be used for alerts or in emergency situations."
		},
		{
			id: 5,
			image: "./Images/Group 216.png",
			title: "RECEIVE A LOW BATTERY NOTIFICATION",
			description:
				"Get a low battery alarm on the app as soon as the battery level drops below 20% reminding you to recharge the collar."
		}
	]
	return (
		<div className="AllInfo">
			{allinfo?.map((v, k) => (
				<AllInfoItem
					id={v?.id}
					image={v?.image}
					title={v?.title}
					description={v?.description}
				/>
			))}
		</div>
	)
}

export default AllInfo
