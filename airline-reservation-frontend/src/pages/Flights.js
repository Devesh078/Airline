import FlightCard from "../components/FlightCard";

const dummyFlights = [
{
airline:"Indigo",
flightNo:"6E203",
source:"Mumbai",
destination:"Delhi",
departure:"10:30",
arrival:"12:40",
price:4500
},
{
airline:"Air India",
flightNo:"AI502",
source:"Mumbai",
destination:"Bangalore",
departure:"13:20",
arrival:"15:30",
price:5200
},
{
airline:"Vistara",
flightNo:"UK933",
source:"Mumbai",
destination:"Chennai",
departure:"18:10",
arrival:"20:30",
price:6100
}
];

function Flights(){

return(

<div className="max-w-6xl mx-auto p-10 space-y-6">

<h1 className="text-3xl font-bold mb-6">
Available Flights
</h1>

{dummyFlights.map((flight,index)=>(
<FlightCard key={index} flight={flight}/>
))}

</div>

);

}

export default Flights;