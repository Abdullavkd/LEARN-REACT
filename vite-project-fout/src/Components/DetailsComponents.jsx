import { useState } from "react";
import { useEffect } from "react";
import { useParams } from "react-router-dom";

export default function DetailsComponents() {
    const {id} = useParams();
    const [details, setDetails] = useState();
    
    useEffect(() => {
        async function getDetails() {
            const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
            const data = await res.json();
            setDetails(data);
        }

        getDetails()

        // This line removes the yellow warning:
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [])

    if(!details) {
        return (<h1>Loading</h1>)
    }
    
    return (
        <div>
            <h1>{details.title}</h1>
            <h3>{details.body}</h3>
        </div>
    )
}