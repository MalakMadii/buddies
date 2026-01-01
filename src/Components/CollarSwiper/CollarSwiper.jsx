import React from "react"
import Title from "../Title/Title"
import { Navigation, Pagination } from "swiper/modules"
import { Swiper, SwiperSlide } from "swiper/react"
import { Link, Outlet, useNavigate } from "react-router-dom"

const CollarSwiper = () => {
	const navigate = useNavigate()
	const handleOpenCollar = () => {
		navigate("shopping-cart")
	}
	return (
		<div className="CollarSwiper">
			<Title title={"DURABLE & COMPACT DESIGN"} />

			<div className="subtitle">AVAILABLE IN 2 DIFFERENT COLORS</div>

			<Swiper
				slidesPerView={2}
				spaceBetween={30}
				pagination={{
					clickable: true
				}}
				navigation={true}
				modules={[Pagination, Navigation]}
				className="mySwiper">
				<SwiperSlide>
					<div className="item">
						<img src="./Images/Image 2.png" class="image" />
					</div>
				</SwiperSlide>

				<SwiperSlide>
					<div className="item">
						<img src="./Images/blue.png" class="image1" />
					</div>
				</SwiperSlide>

				<SwiperSlide>
					<div className="item">
						<img src="./Images/Image 3.png" class="image" />
					</div>
				</SwiperSlide>
			</Swiper>

			<div className="item-1">
				<div className="holder">
					<img src="./Images/security.png" class="icon" />
					<div className="head">IP67 Water and Dust Proof</div>
				</div>

				<div className="text">
					The tracker although small in size, is very much durable. It
					is built to handle all your pet’s activities from daily
					walks to swimming and big adventures.
				</div>
			</div>

			<div className="item-2">
				<div className="holder">
					<img src="./Images/on-off-button.png" class="icon" />
					<div className="head">Remote Shutdown</div>
				</div>

				<div className="text">
					Shutdown the tracker remotely through the app.
				</div>
			</div>
			<button className="button" onClick={handleOpenCollar}>
				BUY NOW
			</button>
		</div>
	)
}

export default CollarSwiper
