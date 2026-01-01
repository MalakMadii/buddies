import React from "react"

const AppAccount = () => {
	return (
		<div className="AppAccount">
			<img src="./Images/girl-dog.png" class="image" />

			<div className="holder">
				<div className="apps">
					<div className="title">CREATE AN ACCOUNT</div>

					<div className="item">
						<div className="icon-text">
							<i class=" icon fa-brands fa-apple"></i>

							<div className="text">APPLE</div>
						</div>
						<div className="icon-text">
							<i class="icon fa-brands fa-google"></i>

							<div className="text">GOOGLE</div>
						</div>
					</div>

					<div className="or">_______________ OR _______________</div>

					<div className="form">
						<div className="title-2">SIGN UP WITH EMAIL</div>
						<div className="icon-input">
							<i class="  icons fa-solid fa-user"></i>
							<input type={Text} className="input-box" />
						</div>
						<div className="icon-input">
							<i class=" icons fa-solid fa-lock"></i>
							<input type={"password"} className="input-box" />
						</div>
						<div className="icon-input">
							<i class="icons fa-solid fa-envelope"></i>
							<input type={"email"} className="input-box" />
						</div>

						<div className="icon-input">
							<i class="icons fa-solid fa-phone"></i>
							<input type={"tel"} className="input-box" />
						</div>
					</div>
				</div>

				<button className="button">SUBMIT</button>
			</div>
		</div>
	)
}

export default AppAccount
