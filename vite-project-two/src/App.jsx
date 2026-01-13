
// import { useEffect } from "react";
import { useEffect, useState } from "react";
import Posts from "./components/Posts";
// import Posts from "./components/Posts";


function App() {


  const [posts, setPost] = useState([]);
  const [loading, setLoading] = useState(true);

  const dataFetch = async () => {
    setLoading(true);
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts`);
    const data = await res.json();
    setLoading(false);
    setPost(data);
  }
 
 useEffect(() => {
  dataFetch()
 },[])

 if(loading) {
  return <h1><Posts id={`Loading Page, Don't Worry...`}/></h1>
 }

  return (
    
    <div>
      {/* <button onClick={dataFetch}>Hello</button> */}
      {posts.map((val) => <Posts key={val.id} id={val.id} title={val.title} body={val.body}/>)}
    </div>
   
  )
}

export default App
