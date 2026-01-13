import { useRef, useState } from "react"


export default function NumberFeature() {
    const numberRef = useRef()

    const getFact = async () => {

        setLoading(true);

        const n = numberRef.current.value;
        const data = await fetch(`https://retoolapi.dev/wwx6MA/abdulladata/${n}`);
        const response = await data.text();

        setLoading(false);

        setFact(response)
    }

    const [fact, setFact] = useState();
    const [loading, setLoading] = useState(false);

    if(loading) {
        return <div>Programme is loading...</div>
    }

    return (
        <div>
            <input ref={numberRef} type="Number" placeholder="Enter a Number" />
            <button onClick={getFact}>Enter</button>
            <p>Your Data is : {fact}</p>
        </div>
    )
}