import useMultiple from "../Hooks/useMultiple";

export default function MultiplicationTwo() {
    const {value, setValue} = useMultiple();

    
    const multiplication = () => {
        setValue(value * 2)
    }

    return (
        <div>
            <h1>{value}</h1>
            <button onClick={multiplication}>Click Here</button>
        </div>
    )
}