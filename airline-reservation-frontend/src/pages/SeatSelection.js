import { useState } from "react";
import { useNavigate } from "react-router-dom";
function SeatSelection(){

const rows = 6;
const cols = ["A","B","C","D"];

const [selectedSeats,setSelectedSeats] = useState([]);

const toggleSeat = (seat) => {

if(selectedSeats.includes(seat)){
setSelectedSeats(selectedSeats.filter(s => s !== seat));
}else{
setSelectedSeats([...selectedSeats, seat]);
}

};
const navigate = useNavigate();
return(

<div className="min-h-screen bg-gray-100 flex flex-col items-center p-10">

<h1 className="text-3xl font-bold mb-6">
Select Your Seat
</h1>

{/* Plane Body */}

<div className="bg-white p-8 rounded-xl shadow-lg">

{Array.from({length:rows}).map((_,rowIndex)=>(

<div key={rowIndex} className="flex gap-4 mb-3">

{cols.map((col)=>{

const seat = col + (rowIndex+1);
const isSelected = selectedSeats.includes(seat);

return(

<button
key={seat}
onClick={()=>toggleSeat(seat)}
className={`w-12 h-12 rounded-lg border font-semibold
${isSelected ? "bg-green-500 text-white" : "bg-gray-200"}
`}
>

{seat}

</button>

);

})}

</div>

))}

</div>

{/* Selected Seats */}

<div className="mt-6">

<p className="text-lg">
Selected Seats: {selectedSeats.join(", ") || "None"}
</p>

<button
onClick={()=>navigate("/ticket")}
className="mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
>
Confirm Booking
</button>

</div>

</div>

);

}

export default SeatSelection;