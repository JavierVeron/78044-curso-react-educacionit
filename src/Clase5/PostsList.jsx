const WithPosts = (BaseComponent) => {
    const productos = [
        {id:1, nombre:"Coca Cola, precio:3000"},
        {id:2, nombre:"Pepsi, precio:2800"},
        {id:3, nombre:"Coca Cola Zero, precio:2900"},
        {id:4, nombre:"Pepsi Max, precio:3000"}
    ]

    return function (props) {
        return <BaseComponent posts={productos} {...props} />
    }
}

const PostsLists = (props) => {
    return (
        <div className="container">
            <div className="row">
                <div className="col">
                    <ul className="list-group">
                        {
                            props.posts.map(item => (
                                <li key={item.id} className="list-group-item">{item.nombre}</li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default WithPosts(PostsLists)