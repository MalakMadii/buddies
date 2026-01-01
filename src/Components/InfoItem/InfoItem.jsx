import React from "react"

const InfoItem = ({ image, title, subtitle, text }) => {
	return (
		<div className="InfoItem">
			<img src={image} className="image" />

			<div className="holder">
				<div className="title">{title}</div>
				<div className="subtitle">{subtitle}</div>
				<div className="text">{text}</div>
			</div>
		</div>
	)
}

export default InfoItem
