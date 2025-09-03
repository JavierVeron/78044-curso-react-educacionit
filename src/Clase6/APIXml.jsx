import { useEffect, useState } from "react"
import Loading from "./Loading";
import PostsList from "../Clase6/PostsList";

const APIXml = () => {
    const [loaded, setLoaded] = useState(false);
    const [posts, setPosts] = useState([]);

    useEffect(() => {
        const xhr = new XMLHttpRequest;
        xhr.responseType = "json";
        xhr.open("GET", "https://fakestoreapi.com/products");
        xhr.send();
        xhr.addEventListener("load", () => {
            setLoaded(true);
            setPosts(xhr.response);
        })
    }, [])

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <h1 className="fw-bold">API XmlHttpRequest</h1>
                    {loaded ? <PostsList data={posts} /> : <Loading />}
                </div>
            </div>
        </div>
    )
}

export default APIXml