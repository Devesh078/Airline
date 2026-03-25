import { useState } from "react";

function SearchFlights(){

const [source,setSource] = useState("");
const [destination,setDestination] = useState("");

const handleSearch = () => {
console.log(source,destination);
};

return(

<div style={{padding:"30px"}}>

<h2>Search Flights</h2>

<input
placeholder="Source"
value={source}
onChange={(e)=>setSource(e.target.value)}
/>

<br/><br/>

<input
placeholder="Destination"
value={destination}
onChange={(e)=>setDestination(e.target.value)}
/>

<br/><br/>

<button onClick={handleSearch}>Search</button>

</div>

);

}

export default SearchFlights;