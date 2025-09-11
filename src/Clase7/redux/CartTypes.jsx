import { AGREGAR_PRODUCTO, ELIMINAR_PRODUCTO, VACIAR_CARRITO } from "./CartActions";

export const AGREGAR_PRODUCTO_TYPE = (id) => ({type:AGREGAR_PRODUCTO, payload:id});
export const ELIMINAR_PRODUCTO_TYPE = (id) => ({type:ELIMINAR_PRODUCTO, payload:id});
export const VACIAR_CARRITO_TYPE = {type:VACIAR_CARRITO};