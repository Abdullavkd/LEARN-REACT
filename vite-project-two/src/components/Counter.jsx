
import UseCount from "../hooks/CountHook";

export default function Counter() {
    const {count, setCount} = UseCount();

    const counter = ()=> {
        setCount(count+1);
    }

    return(
        <div>
            <h1>{count}</h1>
            <button onClick={counter}>Click Me!</button>
        </div>
    )
}