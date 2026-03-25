import { useNavigate } from "react-router-dom";

function FlightCard({flight}){

const navigate = useNavigate(); // ✅ Correct place

return(

<div className="bg-white rounded-xl shadow-lg p-6 flex justify-between items-center hover:shadow-2xl transition">

{/* Airline Info */}

<div>

<h2 className="text-xl font-bold text-blue-700">
{flight.airline}
</h2>

<p className="text-gray-500">
{flight.flightNo}
</p>

</div>

{/* Route */}

<div className="text-center">

<p className="text-lg font-semibold">
{flight.source} → {flight.destination}
</p>

<p className="text-gray-500">
{flight.departure} - {flight.arrival}
</p>

</div>

{/* Price */}

<div className="text-right">

<p className="text-2xl font-bold text-green-600">
₹{flight.price}
</p>

<button
onClick={()=>navigate("/seats")}
className="mt-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
>
Select Flight
</button>

</div>

</div>

);

}

export default FlightCard;