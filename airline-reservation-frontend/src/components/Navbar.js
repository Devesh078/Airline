import { Link } from "react-router-dom";

function Navbar(){

return(

<nav className="bg-blue-900 text-white shadow-lg">

<div className="max-w-7xl mx-auto flex justify-between items-center p-4">

<h1 className="text-2xl font-bold">SkyBook</h1>

<div className="space-x-6">

<Link to="/" className="hover:text-yellow-400">Home</Link>

<Link to="/flights" className="hover:text-yellow-400">Flights</Link>

<Link to="/login" className="hover:text-yellow-400">Login</Link>

<Link to="/register" className="bg-yellow-400 text-black px-4 py-2 rounded-lg hover:bg-yellow-300 transition transform hover:scale-105">
</Link>

</div>

</div>

</nav>

);

}

export default Navbar;