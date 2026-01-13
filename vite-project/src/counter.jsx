import { useState } from "react";
import './Counter.css'


export function Counter() {
    const [count, setCount] = useState(0)

    function increment(){
        setCount(count*10000);
    }
    return (
    <>
        <div>
            
        <button onClick={increment} className="button"><h1 className="h1">Count {count}</h1></button>
        </div>
    </>
        
    )
    
}