import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchBox() {

const navigate = useNavigate(); // ✅ move here

const [tripType, setTripType] = useState("oneway");
const [source,setSource] = useState("");
const [destination,setDestination] = useState("");
const [date,setDate] = useState("");
const [returnDate,setReturnDate] = useState("");

const [adults, setAdults] = useState(1);
const [children, setChildren] = useState(0);
const [travelClass, setTravelClass] = useState("Economy");
const [showPassengerMenu, setShowPassengerMenu] = useState(false);
const today = new Date().toISOString().split("T")[0];
return (

<div className="backdrop-blur-xl bg-white/10 border border-white/20 p-6 rounded-2xl shadow-2xl max-w-3xl">

{/* Trip Type Tabs */}

<div className="flex gap-6 mb-4 text-white">

<button
onClick={() => setTripType("oneway")}
className={`px-4 py-2 rounded-lg ${
tripType === "oneway"
? "bg-yellow-400 text-black"
: "bg-white/20"
}`}
>
One Way
</button>

<button
onClick={() => setTripType("roundtrip")}
className={`px-4 py-2 rounded-lg ${
tripType === "roundtrip"
? "bg-yellow-400 text-black"
: "bg-white/20"
}`}
>
Round Trip
</button>

</div>

{/* Passenger Selector */}

<div className="relative mb-4">

<button
onClick={() => setShowPassengerMenu(!showPassengerMenu)}
className="bg-white/20 px-4 py-2 rounded-lg text-white"
>

{adults} Adult • {children} Child • {travelClass}

</button>

{showPassengerMenu && (

<div className="absolute bg-white text-black p-4 rounded-lg shadow-lg mt-2 w-64">

{/* Adults */}

<div className="flex justify-between items-center mb-3">

<span>Adults</span>

<div className="flex gap-2">

<button onClick={() => adults > 1 && setAdults(adults-1)}>-</button>

<span>{adults}</span>

<button onClick={() => setAdults(adults+1)}>+</button>

</div>

</div>

{/* Children */}

<div className="flex justify-between items-center mb-3">

<span>Children</span>

<div className="flex gap-2">

<button onClick={() => children > 0 && setChildren(children-1)}>-</button>

<span>{children}</span>

<button onClick={() => setChildren(children+1)}>+</button>

</div>

</div>

{/* Travel Class */}

<select
className="w-full border p-2 rounded"
value={travelClass}
onChange={(e)=>setTravelClass(e.target.value)}
>

<option>Economy</option>
<option>Business</option>
<option>First Class</option>

</select>

</div>

)}

</div>

{/* Search Fields */}

<div className="grid md:grid-cols-5 grid-cols-1 gap-4">

<input
className="p-3 rounded-lg text-black"
placeholder="From"
value={source}
onChange={(e)=>setSource(e.target.value)}
/>

<input
className="p-3 rounded-lg text-black"
placeholder="To"
value={destination}
onChange={(e)=>setDestination(e.target.value)}
/>

<input
type="date"
min={today}
className="p-3 rounded-lg text-black"
value={date}
onChange={(e)=>setDate(e.target.value)}
/>

{tripType === "roundtrip" && (

<input
type="date"
min={date || today}
className="p-3 rounded-lg text-black"
value={returnDate}
onChange={(e)=>setReturnDate(e.target.value)}
/>

)}

<button
onClick={()=>navigate("/flights")}
className="bg-yellow-400 text-black font-semibold rounded-lg hover:bg-yellow-300 hover:scale-105 transition"
>
Search Flights
</button>

</div>

</div>

);

}

export default SearchBox;