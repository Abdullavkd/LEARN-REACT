import { useState } from "react";
import CountContest from "../contexts/CountContext";

export default function CountProvider({children}) {
    const [count, setCount] = useState(0);
    
    return (
        <CountContest.Provider value={{count, setCount}}>
            {children}
        </CountContest.Provider>
    )
}