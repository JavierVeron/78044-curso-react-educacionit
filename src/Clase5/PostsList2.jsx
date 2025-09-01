import useAPI from "./useAPI"

const PostsLists2 = () => {
    const productos = useAPI("https://fakestoreapi.com/products");

    return (
        <div className="container">
            <div className="row">
                <div className="col">
                    <ul className="list-group">
                        {
                            productos.map(item => (
                                <li key={item.id} className="list-group-item">{item.title} ${item.price}</li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default PostsLists2