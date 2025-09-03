import { useEffect, useState } from "react"
import Loading from "./Loading";
import PostsList from "./PostsList";
import APIClient from "./APIClient";

const APIAxios = () => {
    const [loaded, setLoaded] = useState(false);
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        (async () => {
            try {
                const response = await APIClient.get("/products")

                if (response.status == 200) {
                    setLoaded(true);
                    setPosts(response.data);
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
                    <h1 className="fw-bold">API Axios</h1>
                    {loaded ? <PostsList data={posts} /> : <Loading />}
                </div>
            </div>
        </div>
    )
}

export default APIAxios