import { useState } from "react";
import MultipleContext from "../contexts/MultipleContext";

export default function MultiplicationProvider({children}){
    const [value, setValue] = useState(1);

    return (
        <MultipleContext.Provider value={{value, setValue}}>
            {children}
        </MultipleContext.Provider>
    )
}