import { Link } from "react-router-dom";
import DetailsComponents from "../Components/DetailsComponents";

export default function Details() {
    return(
        <div>
            <Link to={'/posts'}>Back</Link>
            <DetailsComponents/>
        </div>
    )
}