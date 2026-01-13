import useCount from "../Hooks/useCount"

export default function Counter(){
    const {count, setCount} = useCount();
    
    const counter = () => {
        setCount(count+1)
    }
    return(
        <div>
            <h1>{count}</h1>
            <button onClick={counter}>Click Me!</button>
        </div>
    )
}