import React from "react"

const AppCart = () => {
	return (
		<div className="AppCart">
			<div className="holder">
				<div className="card-1">
					<img src="./Images/blue.png" class="image" />

					<div className="description">
						<div className="title">
							Health and GPS Tracker For Cats & Dogs
						</div>
						<div className="price">$59.99</div>
					</div>
				</div>

				<div className="card-2">
					<div className="description">
						<div className="title">Basic Bundle </div>
						<div className="price"> $59</div>
					</div>
				</div>
			</div>

			<div className="card-3">
				<div className="head">Order Summary</div>
				<div className="list">
					<div className="text">Number of Products</div>
					<div className="prices">1</div>
				</div>
				<div className="list">
					<div className="text">Price</div>
					<div className="prices">$59.99</div>
				</div>
				<div className="list">
					<div className="text">Shipping Fee</div>
					<div className="prices">FREE</div>
				</div>

				<div className="total">
					<div className="tot">Total</div>
					<div className="totalPrice">$59.99</div>
				</div>

				<button className="button">Check Out</button>
			</div>
		</div>
	)
}

export default AppCart
