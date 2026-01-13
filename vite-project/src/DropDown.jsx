import { useEffect, useState } from "react"


export default function DropDown() {
    const states = {
        Kerala: "Thiruvanathapuram",
        Gujarath: "Gandhi Nagar",
        Karnataka: "Bengaluru",
        West_Bengal: "Kolkata",
        Tamil_Nadu: "Chennai"
    }

    const [selectedState, toSelectState] = useState("Kerala");
    const [capital, toSelectCapital] = useState("Thiruvananthapuram");

    const selectState = (e) => {
        toSelectState(e.target.value);
    }

    // const changeCapital = () => {
    //     toSelectCapital(states[selectedState])
    //     console.log(states[selectedState])
    // }
    useEffect(() => toSelectCapital(states[selectedState]), [selectedState]);  


return (
    <div>
        <select onChange={selectState}>
            <option value="Kerala">Kerala</option>
            <option value="Gujarath">Gujarath</option>
            <option value="Karnataka">Karnataka</option>
            <option value="West_Bengal">West Bengal</option>
            <option value="Tamil_Nadu">Tamil Nadu</option>
        </select>
        <p>Selected State Is: {selectedState}</p>
        <p>Capital of {selectedState} is: {capital}</p>
    </div>
    
)
    
}