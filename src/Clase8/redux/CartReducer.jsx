import productosJSON from "../../assets/productos.json";
import { AGREGAR_PRODUCTO_TYPE, DECREMENTAR_ITEM_TYPE, ELIMINAR_PRODUCTO_TYPE, INCREMENTAR_ITEM_TYPE, VACIAR_CARRITO_TYPE } from "./CartTypes";

const initialState = {
    carrito:[],
    total:0,
    suma:0
}

const CartReducer = (state=initialState, action) => {
    let producto;

    switch(action.type) {
        case AGREGAR_PRODUCTO_TYPE:
            producto = state.carrito.find(item => item.id == action.payload);

            if (producto) {
                producto.cantidad++;
            } else {
                producto = productosJSON.find(item => item.id == action.payload);
                producto.cantidad = 1;
                state.carrito.push(producto);
            }
            
            console.log("Se agregó el Producto #" + action.payload);

            return {
                ...state,
                producto:state.carrito,
                total:state.carrito.reduce((acum, item) => acum += item.cantidad, 0),
                suma:state.carrito.reduce((acum, item) => acum += item.precio * item.cantidad, 0)
            }
        case ELIMINAR_PRODUCTO_TYPE:
            const carritoActualizado = state.carrito.filter(item => item.id != action.payload);
            console.log("Se eliminó el Producto #" + action.payload);            

            return {
                ...state,
                carrito:carritoActualizado,
                total:carritoActualizado.reduce((acum, item) => acum += item.cantidad, 0),
                suma:carritoActualizado.reduce((acum, item) => acum += item.precio * item.cantidad, 0)
            }
        case VACIAR_CARRITO_TYPE:
            console.log("Se vació el Carrito");

            return {
                carrito:[],
                total:0,
                suma:0
            };
        case INCREMENTAR_ITEM_TYPE:            
            producto = state.carrito.find(item => item.id == action.payload);

            if (producto.stock > producto.cantidad) {
                producto.cantidad++;
            }
            
            return {
                ...state,
                producto:state.carrito,
                total:state.carrito.reduce((acum, item) => acum += item.cantidad, 0),
                suma:state.carrito.reduce((acum, item) => acum += item.precio * item.cantidad, 0)
            }
        case DECREMENTAR_ITEM_TYPE:
            producto = state.carrito.find(item => item.id == action.payload);

            if (producto.cantidad > 1) {
                producto.cantidad--;
            }
            
            return {
                ...state,
                producto:state.carrito,
                total:state.carrito.reduce((acum, item) => acum += item.cantidad, 0),
                suma:state.carrito.reduce((acum, item) => acum += item.precio * item.cantidad, 0)
            }
        default:
            return state;
    }
}

export default CartReducer