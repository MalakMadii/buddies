import React from "react"
import Description from "../Description/Description"
import Title from "../Title/Title"
import { NavLink } from "react-router-dom"

const AppSubscription = () => {
	const number = [
		{
			id: 1,
			name: "1 month"
		},
		{
			id: 2,
			name: "2 months"
		},
		{
			id: 3,
			name: "1 year "
		},
		{
			id: 3,
			name: "2 years"
		}
	]
	return (
		<div className="AppSubscription">
			<div className="head">
				<Title title={"Pick Your Subscription Plan"} />
				<Description
					description={
						"There’s a plan suitable for every one. A subscription allows you to share the location from anywhere in the world."
					}
				/>
			</div>

			<div className="holder">
				<div className="card">
					<div className="title">Basic</div>
					<div className="text">
						We’ve got a plan that suits your every need
						<br />
						<br />
						Select the duration of your subscription:
					</div>

					<div className="box">
						<NavLink className="num-1">1 month</NavLink>
						<NavLink className="num">6 months</NavLink>
						<NavLink className="num">1 year</NavLink>
						<NavLink className="num">2 years</NavLink>
					</div>

					<div className="price">$59</div>

					<div className="description">
						<div className="list">
							<div className="icon">✔ </div>
							<div className="desc">Regular Location Updates</div>
						</div>

						<div className="list">
							<div className="icon">✔ </div>
							<div className="desc">Unlimited LIVE Tracking</div>
						</div>

						<div className="list">
							<div className="icon">✔ </div>
							<div className="desc">
								Activity & Sleep Plus wellness features
							</div>
						</div>

						<div className="button-1">
							<button className="button">BUY NOW</button>
						</div>
					</div>
				</div>

				<div className="card">
					<div className="title">Premium</div>
					<div className="text">
						We’ve got a plan that suits your every need
						<br />
						<br />
						Select the duration of your subscription:
					</div>

					<div className="box">
						<NavLink className="num-1">1 month</NavLink>
						<NavLink className="num">6 months</NavLink>
						<NavLink className="num">1 year</NavLink>
						<NavLink className="num">2 years</NavLink>
					</div>

					<div className="price">$99</div>

					<div className="description">
						<div className="list">
							<div className="icon">✔ </div>
							<div className="desc">Regular Location Updates</div>
						</div>

						<div className="list">
							<div className="icon">✔ </div>
							<div className="desc">Unlimited LIVE Tracking</div>
						</div>

						<div className="list">
							<div className="icon">✔ </div>
							<div className="desc">
								Activity & Sleep Plus wellness features
							</div>
						</div>

						<div className="list">
							<div className="icon">✔ </div>
							<div className="desc">Family Sharing</div>
						</div>

						<div className="list">
							<div className="icon">✔ </div>
							<div className="desc">Worldwide Coverage*</div>
						</div>

						<div className="list">
							<div className="icon">✔ </div>
							<div className="desc">365 Day Location History</div>
						</div>
					</div>

					<div className="button-2">
						<button className="button">BUY NOW</button>
					</div>
				</div>
			</div>
		</div>
	)
}

export default AppSubscription
