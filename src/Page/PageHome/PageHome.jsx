import React from "react"
import Hero from "../../Components/Hero/Hero"
import Title from "../../Components/Title/Title"
import Description from "../../Components/Description/Description"
import Feature from "../../Components/Feature/Feature"
import About from "../../Components/About/About"
import Follow from "../../Components/Follow/Follow"
import Normal from "../../Components/Normal/Normal"

const PageHome = () => {
	return (
		<div className="PageHome">
			<Hero />
			<Title />
			<Description />
			<Feature />
			<About />
			<Follow />
			<Normal />
		</div>
	)
}

export default PageHome
