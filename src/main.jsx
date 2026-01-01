import { StrictMode } from "react"
import { createRoot } from "react-dom/client"
import App from "./App.jsx"
import "./index.css"
import "./assets/scss/style.scss"
import "./assets/fontawesome/fontawesome/all.css"
import { HashRouter } from "react-router-dom"
import { Swiper, SwiperSlide } from "swiper/react"

// Import Swiper styles
import "swiper/css"
import "swiper/css/pagination"
import "swiper/css/navigation"
//import "swiper/css"
//import "swiper/css/pagination"
//import "swiper/css/navigation"

createRoot(document.getElementById("root")).render(
	<StrictMode>
		<HashRouter>
			<App />
		</HashRouter>
	</StrictMode>
)
