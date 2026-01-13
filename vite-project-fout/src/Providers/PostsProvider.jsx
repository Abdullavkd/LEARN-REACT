import { useState } from "react";
import PostsContext from "../Contexts/PostsContext";

export default function PostsProvider({children}) {
    const [post, setPosts] = useState([]);

    return (
        <div>
            <PostsContext.Provider value={{post, setPosts}}>
                {children}
            </PostsContext.Provider>
        </div>
    )
}