function Ticket(){

const ticket = {
name:"Devesh Ganji",
flight:"Indigo 6E213",
from:"Mumbai",
to:"Delhi",
seat:"A3",
date:"12 May 2026",
departure:"10:30",
gate:"B12"
};

return(

<div className="min-h-screen bg-gray-100 flex justify-center items-center">

<div className="bg-white w-96 rounded-2xl shadow-2xl overflow-hidden">

{/* Header */}

<div className="bg-blue-700 text-white p-4 text-center">

<h2 className="text-xl font-bold">
Boarding Pass
</h2>

<p>{ticket.flight}</p>

</div>

{/* Ticket Body */}

<div className="p-6 space-y-4">

<div className="flex justify-between">

<div>
<p className="text-gray-500">From</p>
<p className="font-bold">{ticket.from}</p>
</div>

<div>
<p className="text-gray-500">To</p>
<p className="font-bold">{ticket.to}</p>
</div>

</div>

<div className="flex justify-between">

<div>
<p className="text-gray-500">Passenger</p>
<p className="font-bold">{ticket.name}</p>
</div>

<div>
<p className="text-gray-500">Seat</p>
<p className="font-bold">{ticket.seat}</p>
</div>

</div>

<div className="flex justify-between">

<div>
<p className="text-gray-500">Date</p>
<p>{ticket.date}</p>
</div>

<div>
<p className="text-gray-500">Departure</p>
<p>{ticket.departure}</p>
</div>

</div>

<div className="text-center border-t pt-4">

<p className="text-gray-500">Gate</p>
<p className="text-lg font-bold">{ticket.gate}</p>

</div>

</div>

</div>

</div>

);

}

export default Ticket;