import { useContext } from "react";
import PostsContext from "../Contexts/PostsContext";

export default function usePosts() {
    return useContext(PostsContext)
}