import './Blog.css'
export default function Blog({title, content, card}){
    
    return(
        <div className="Blog-div">
            <h2>{card}</h2>
            <h1>{title}</h1>
            <h5>{content}</h5>
        </div>
    )
}