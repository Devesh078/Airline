import SearchBox from "../components/SearchBox";
import airplane from "../assets/airplane.png";
import { FaPlane } from "react-icons/fa";
function Home() {
  return (
    <div className="bg-gradient-to-r from-blue-900 via-blue-700 to-blue-500 min-h-screen text-white overflow-hidden relative">
      <div className="flight-path">
  <FaPlane />
</div>
      <div className="max-w-7xl mx-auto pt-24 grid grid-cols-2 items-center">

        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 opacity-20 blur-3xl rounded-full"></div>
<div className="absolute bottom-10 right-10 w-72 h-72 bg-indigo-400 opacity-20 blur-3xl rounded-full"></div>

        {/* Left Side */}
        <div>

          <h1 className="text-5xl font-bold mb-6 leading-tight">
            Find & Book <br/> Your Dream Flight ✈️
          </h1>

          <p className="text-lg mb-8 text-gray-200">
            Discover the best airline deals and travel across the world
            with comfort and convenience.
          </p>
          <SearchBox/>
<div className="trail"></div>
        </div>


        {/* Right Side Image */}

        <div className="relative ml-10">
    <div className="absolute w-96 h-96 bg-blue-400 opacity-30 blur-3xl rounded-full -z-10"></div>
          <img
  src={airplane}
  alt="airplane" 
  className="w-full drop-shadow-2xl rounded-xl hover:scale-105 transition duration-500 animate-[float_6s_ease-in-out_infinite]"
/>

        </div>

      </div>

    </div>
  );
}

export default Home;