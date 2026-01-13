import { useEffect } from "react";
import usePosts from "../Hooks/usePosts";
import { Link } from "react-router-dom";

export default function PostComponets() {
    const {post, setPosts} = usePosts();

    const posts = async () => {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts');
        const data = await res.json();
        setPosts(data)
    }

    useEffect(() => {
        posts()
    },[])

    return(
        <div>
            <h1>Posts</h1>
            {/* <button onClick={posts}>Hello</button> */}
            <ol>
                {post.map(val => <Link to={`http://localhost:5175/posts/${val.id}`}><li>{val.title}</li></Link>)}
            </ol>
        </div>
    )
}