import { useDispatch, useSelector } from "react-redux"
import { DECREMENTAR_ITEM, ELIMINAR_PRODUCTO, INCREMENTAR_ITEM, VACIAR_CARRITO } from "./redux/CartActions";

const Carrito = () => {
    const carrito = useSelector((state) => state.carrito);
    const total = useSelector((state) => state.total);
    const suma = useSelector((state) => state.suma);
    const dispatch = useDispatch();

    const vaciarCarrito = () => {
        dispatch(VACIAR_CARRITO);
    }

    const eliminarProducto = (id) => {
        dispatch(ELIMINAR_PRODUCTO(id));
    }

    const incrementarItem = (id) => {        
        dispatch(INCREMENTAR_ITEM(id));
    }

    const decrementarItem = (id) => {
        dispatch(DECREMENTAR_ITEM(id));
    }

    if (total == 0) {
        return (
            <div className="container my-5">
                <div className="row">
                    <div className="col">
                        <h1 className="text-center fw-bold">El Carrito está vacío!</h1>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <h1>Carrito de Compras</h1>
                    <table className="table">
                        <tbody>
                            <tr>
                                <td colSpan={6} className="text-end"><button className="btn btn-warning fw-bold" onClick={vaciarCarrito}>Vaciar Carrito</button></td>
                            </tr>
                            {
                                carrito.map(item => (
                                    <tr key={item.id}>
                                        <td><img src={item.imagen} alt={item.nombre} width={80} /></td>
                                        <td className="align-middle">{item.nombre}</td>
                                        <td className="align-middle text-center">${item.precio}</td>
                                        <td className="align-middle text-center">
                                            <button className="btn btn-warning fw-bold mx-1" onClick={() => {decrementarItem(item.id)}}>-</button>
                                            <span>x{item.cantidad}</span>
                                            <button className="btn btn-warning fw-bold mx-1" onClick={() => {incrementarItem(item.id)}}>+</button>
                                        </td>
                                        <td className="align-middle text-center">${item.precio * item.cantidad}</td>
                                        <td className="align-middle text-end"><button className="btn btn-warning fw-bold" onClick={() => {eliminarProducto(item.id)}}>Eliminar</button></td>
                                    </tr>
                                ))
                            }
                            <tr>
                                <td colSpan={4} className="text-center"><b>Total a Pagar</b></td>
                                <td className="text-center"><b>${suma}</b></td>
                                <td className="text-center">&nbsp;</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default Carrito