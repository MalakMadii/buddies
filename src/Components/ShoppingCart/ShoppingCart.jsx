import React, { useState } from "react"

const ShoppingCart = () => {
	const handleClose = () => {
		window.history.back()
	}
	return (
		<div className="ShoppingCart">
			<div className="item">
				<div className="head">Shopping Cart</div>
				<div className="x" onClick={handleClose}>
					x
				</div>
			</div>
			<div className="box">
				<img src="./Images/blue.png" class="image" />

				<div className="holder">
					<div className="title">
						Health and GPS Tracker For Cats & Dogs
					</div>

					<div className="price">$59.99</div>
				</div>
			</div>

			<div className="list">
				<div className="text">Number Of Products</div>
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
				<div className="totalText">Total</div>
				<div className="totalPrice">$59.99</div>
			</div>

			<div className="buuton-holder">
				<button className="button">Proceed to Checkout</button>
			</div>
		</div>
	)
}

export default ShoppingCart
