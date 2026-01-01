import React from "react"
import Title from "../Title/Title"

const CollarHero = () => {
	return (
		<div className="CollarHero">
			<img src="./Images/dogCat.png" class="image" />

			<div className="holder">
				<div className="item">
					<div className="title">
						<Title title={"PERFECT FOR YOUR DOG"} />
					</div>
					<div className="icon">
						<img src="./Images/Polygon 2.png" class="img" />
					</div>
				</div>

				<div className="item">
					<div className="icon">
						<img src="./Images/Polygon 3.png" class="img" />
					</div>

					<div className="title">
						<Title title={"AND/OR YOUR CAT"} />
					</div>
				</div>
			</div>
		</div>
	)
}

export default CollarHero
