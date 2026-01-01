import React from "react"
import Description from "../Description/Description"
import Title from "../Title/Title"

const AllInfoItem = ({ image, title, description }) => {
	return (
		<div className="AllInfoItem">
			<div className="image">
				<img src={image} class="img" />
			</div>
			<div className="holder">
				<Title title={title} />
				<Description description={description} />
			</div>
		</div>
	)
}

export default AllInfoItem
