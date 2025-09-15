import { AGREGAR_PRODUCTO_TYPE, DECREMENTAR_ITEM_TYPE, ELIMINAR_PRODUCTO_TYPE, INCREMENTAR_ITEM_TYPE, VACIAR_CARRITO_TYPE } from "./CartTypes";

const CartMiddleware = store => next => action => {
    /* console.log(store);
    console.log(next);
    console.log(action); */

    if (action.type == AGREGAR_PRODUCTO_TYPE) {
        console.info(AGREGAR_PRODUCTO_TYPE);
    }

    if (action.type == ELIMINAR_PRODUCTO_TYPE) {
        console.error(ELIMINAR_PRODUCTO_TYPE);
    }

    if (action.type == VACIAR_CARRITO_TYPE) {
        console.warn(VACIAR_CARRITO_TYPE);
    }

    if (action.type == INCREMENTAR_ITEM_TYPE) {
        console.info(INCREMENTAR_ITEM_TYPE);
    }

    if (action.type == DECREMENTAR_ITEM_TYPE) {
        console.info(DECREMENTAR_ITEM_TYPE);
    }

    next(action);
}

export default CartMiddleware