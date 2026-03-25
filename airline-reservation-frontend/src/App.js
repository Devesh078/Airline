import { BrowserRouter, Routes, Route } from "react-router-dom";
import Flights from "./pages/Flights";
import Home from "./pages/Home";
import SearchFlights from "./pages/SearchFlights";
import Booking from "./pages/Booking";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Navbar from "./components/Navbar";
import SeatSelection from "./pages/SeatSelection";
import Ticket from "./pages/Ticket";
function App() {

return (

<BrowserRouter>

<Navbar />

<Routes>

<Route path="/" element={<Home />} />
<Route path="/search" element={<SearchFlights />} />
<Route path="/booking" element={<Booking />} />
<Route path="/login" element={<Login />} />
<Route path="/register" element={<Register />} />
<Route path="/flights" element={<Flights/>} />
<Route path="/seats" element={<SeatSelection/>} />
<Route path="/ticket" element={<Ticket/>} />
</Routes>

</BrowserRouter>

);

}

export default App;