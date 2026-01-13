
import UseCount from "../hooks/CountHook"


export default function Card () {
    const {count} = UseCount();
    return(
        <div>
            <h3>This is a Card</h3>
            <p>Count is: {count} </p>
        </div>
    )
}