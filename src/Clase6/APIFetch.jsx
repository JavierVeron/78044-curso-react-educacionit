import { useEffect, useState } from "react"
import Loading from "./Loading";
import PostsList from "./PostsList";

const APIFetch = () => {
    const [loaded, setLoaded] = useState(false);
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        // Utilizando la función fetch
        /* fetch("https://fakestoreapi.com/products")
        .then(response => response.json())
        .then(data => {
            setLoaded(true);
            setPosts(data);
        }) */

        // Utilizando async/await
        (async () => {
            try {
                const response = await fetch("https://fakestoreapi.com/products");

                if (response.ok) {
                    const data = await response.json();
                    setLoaded(true);
                    setPosts(data);
                } else {
                    throw new Error("Error en el Consumo de la API!");
                }
            } catch (error) {
                setLoaded(true);
                setPosts([]);
            }
        })();
    }, [])

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <h1 className="fw-bold">API Fetch</h1>
                    {loaded ? <PostsList data={posts} /> : <Loading />}
                </div>
            </div>
        </div>
    )
}

export default APIFetch