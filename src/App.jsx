import { useState } from "react"
import reactLogo from "./assets/react.svg"
import viteLogo from "/vite.svg"
import "./App.css"
import PageHome from "./Page/PageHome/PageHome"
import Header from "./Components/Header/Header"
import Footer from "./Components/Footer/Footer"
import PageRoutes from "./PageRoutes/PageRoutes"
import HowItWorks from "./Components/HowItWorks/HowItWorks,"
import Footline from "./Components/Footline/Footline"
import Title from "./Components/Title/Title"

function App() {
	const [count, setCount] = useState(0)

	return (
		<>
			<Header />
			<PageRoutes />
			{/* <PageHome /> */}
			<Footer />
			<Footline />
		</>
	)
}

export default App
