import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import productosJSON from "../assets/productos.json";
import { useDispatch } from "react-redux";
import { AGREGAR_PRODUCTO_TYPE } from "../Clase7/redux/CartTypes";

const Producto = () => {
    const [item, setItem] = useState({});
    const {id} = useParams();
    const dispatch = useDispatch();
    
    useEffect(() => {
        setItem(productosJSON.find(item => item.id == id));
    }, [id])

    const agregarProducto = (id) => {
        dispatch(AGREGAR_PRODUCTO_TYPE(id));
    } 

    if (!item) {
        return (
            <div className="container my-5">
                <div className="row">
                    <div className="col text-center">
                        <h1 className="fw-bold">Error!</h1>
                        <h3>No se encuentra el Producto que estás buscando!</h3>
                        <Link to={"/"} className="btn btn-warning fw-bold">Volver a la Página Principal</Link>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-5 offset-md-1 text-end">
                    <img src={item.imagen} alt={item.nombre} className="img-fluid" />
                </div>
                <div className="col-md-5">
                    <h1>{item.nombre}</h1>
                    <p>{item.descripcion}</p>
                    <p><b>${item.precio}</b></p>
                    <p><button className="btn btn-warning fw-bold" onClick={() => {agregarProducto(item.id)}}>Agregar al Carrito</button></p>
                </div>
            </div>
        </div>
    )
}

export default Producto