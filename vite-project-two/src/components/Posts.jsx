import "./Posts.css"

export default function Posts({id, title, body}) {
    return(
        <div className="div-main-post">
            <div className="div-post">
                <h1 className="h1-post">{id}</h1>
                <h2 className="h2-post">{title}</h2>
                <h5 className="h5-post">{body}</h5>
            </div>
        </div>
        
    )
}