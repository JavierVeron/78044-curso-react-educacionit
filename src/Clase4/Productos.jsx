import { useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import productosJSON from "../assets/productos.json";

const Productos = () => {
    const [items, setItems] = useState(productosJSON);
    const {id} = useParams();
    const [params, setParams] = useSearchParams();
    const queso = params.get("queso");
    const condimento = params.get("condimento");
    
    useEffect(() => {
        if (id) {
            setItems(productosJSON.filter(item => item.categoria == id));
        } else if (queso && !condimento) {
            let resultado = productosJSON.filter(item => item.queso == queso);            
            setItems(resultado);
        } else if (!queso && condimento) {            
            setItems(productosJSON.filter(item => item.condimento == condimento));
        } else if (queso && condimento) {
            setItems(productosJSON.filter(item => item.queso == queso && item.condimento == condimento));
        } else {
            setItems(productosJSON);
        }
    }, [id, queso, condimento])

    if (items.length == 0) {
        return (
            <div className="container my-5">
                <div className="row">
                    <div className="col text-center">
                        <h1 className="fw-bold">Error!</h1>
                        <h3>No se encontraron Productos!</h3>
                        <Link to={"/"} className="btn btn-warning fw-bold">Volver a la Página Principal</Link>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="container my-5">
            <div className="row">
                {
                    items.map(item => (
                        <div key={item.id} className="col-md-3">
                            <Link to={"/producto/" + item.id} className="text-decoration-none">
                                <div className="card border-0 shadow p-3 mb-5 bg-body-tertiary rounded">
                                    <img src={item.imagen} className="card-img-top" alt={item.nombre} />
                                    <div className="card-body text-center">
                                        <p className="card-text fs-5">{item.nombre}</p>
                                        <p className="card-text">${item.precio}</p>
                                    </div>
                                </div>
                            </Link>
                        </div>
                    ))
                }
            </div>
        </div>
    )
}

export default Productos