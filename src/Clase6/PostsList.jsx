const PostsList = ({data}) => {
    if (data.length == 0) {
        return (
            <h1 className="text-center fw-bold text-danger">No se encontraron resultados!</h1>
        )
    }

    return (
        <ul className="list-group list-group-flush">
            {
                data.map(item => (
                    <li key={item.id} className="list-group-item"><img src={item.image} alt={item.title} width={60} /> {item.title} <b>${item.price}</b> (${item.category})</li>
                ))
            }
        </ul>
    )
}

export default PostsList