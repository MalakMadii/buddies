import React from "react"
import InfoItem from "../InfoItem/InfoItem"

const Info = () => {
	const info = [
		{
			id: 1,
			image: "./Images/Group 210.png",
			title: "YOUR PET IS NOT HOME",
			subtitle: "Get notified when your pet leaves the premises",
			text: " Create an invisible fence using the map to set a specific area where your pet is allowed to go! The GPS tracker will alert you via the app, if your pet steps outside this area, letting you know your pet has left the safe zone. This helps you ensure they stay within a safe area, even with no physical fence keeping them"
		},

		{
			id: 2,
			image: "./Images/Group 209.png",
			title: "TRACK THEIR ACTIVITY",
			text: "✔ Step Count: Just like a fitness tracker for humans, this feature counts how many steps your pet to know how much exercise they’re getting each day. ✔ Sleep Monitoring: This function tracks how much and how well your pet is sleeping to see if their sleep patterns change, which might indicate health issues or stress. ✔ Feeding Reminder: This feature can remind you when it’s time to feed your pet. It’s especially useful if you have a busy schedule and want to make sure your pet eats consistently at the same time every day."
		},

		{
			id: 3,
			image: "./Images/Group 208.png",
			title: "CONTACT YOUR PET FROM ANYWHERE",
			subtitle: "Talk to your pet from the tracker",
			text: " You can call the tracker from your phone, and it will play your voice out loud to your pet through a 2 way communication like a phone call. It’s useful for calming your pet if they’re anxious or for giving people who find them directions to locate or return the pet. The device will also record the sounds around your dog for 15 seconds and send them to your smartphone, ensuring that you’re always able to recognize your companion’s immediate environment"
		}
	]

	return (
		<div className="Info">
			{info.map((v) => (
				<InfoItem
					id={v?.id}
					image={v?.image}
					title={v?.title}
					subtitle={v?.subtitle}
					text={v?.text}
				/>
			))}
		</div>
	)
}

export default Info
