import { Link } from "react-router-dom";
import PostsProvider from "../Providers/PostsProvider";
import PostComponets from "../Components/PostsComponents";

export default function Posts(){
    return <div>
        <PostsProvider>
            <Link to={"/"}>Home</Link>
            <PostComponets/>
        </PostsProvider>
    </div>
}