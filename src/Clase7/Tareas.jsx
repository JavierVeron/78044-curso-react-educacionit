import { useState } from "react";
import { createStore } from "redux";

const tasks = [
    {id:1, nombre:"Desayunar", completado:true, tipo:"divertido"},
    {id:2, nombre:"Ir a Trabajar", completado:true, tipo:"productivo"},
    {id:3, nombre:"Almorzar", completado:true, tipo:"divertido"},
    {id:4, nombre:"Merendar", completado:false, tipo:"divertido"},
    {id:5, nombre:"Ir a Correr", completado:false, tipo:"productivo"},
    {id:6, nombre:"Estudiar React JS", completado:true, tipo:"productivo"},
    {id:7, nombre:"Mirar Netflix", completado:false, tipo:"divertido"}
]

const tasksReducer = (state=tasks, action) => {
    let filterTasks;

    switch(action.type) {
        case "SHOW_ALL":
            return tasks;
        case "SHOW_COMPLETE":            
            filterTasks = tasks.filter(item => item.completado);

            return [...filterTasks];
        case "SHOW_NO_COMPLETE":
            filterTasks = tasks.filter(item => !item.completado);

            return [...filterTasks];
        case "FILTER":
            filterTasks = tasks.filter(item => item.tipo == action.payload);
        
            return [...filterTasks];
        default:
            return state;
    }
}

const store = createStore(tasksReducer);

const Tareas = () => {
    const [tareas, setTareas] = useState(store.getState());

    store.subscribe(() => {
        setTareas(store.getState());
    })

    const TODAS = () => {
        store.dispatch({type:"SHOW_ALL"})
    }

    const COMPLETADAS = () => {
        store.dispatch({type:"SHOW_COMPLETE"})
    }

    const NO_COMPLETADAS = () => {
        store.dispatch({type:"SHOW_NO_COMPLETE"})
    }

    const FILTRAR = (valor) => {
        store.dispatch({type:"FILTER", payload:valor})
    }

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <h1 align="Mid">Tareas</h1>
                    <div className="btn-group" role="group">
                        <button type="button" className="btn btn-primary" onClick={TODAS}>Todas</button>
                        <button type="button" className="btn btn-success" onClick={COMPLETADAS}>Completadas</button>
                        <button type="button" className="btn btn-danger" onClick={NO_COMPLETADAS}>No Completadas</button>
                        <button type="button" className="btn btn-warning" onClick={() => {FILTRAR("divertido")}}>Divertidas</button>
                        <button type="button" className="btn btn-dark" onClick={() => {FILTRAR("productivo")}}>Productivas</button>
                    </div>
                    <ul className="list-group list-group-flush">
                        {
                            tareas.map(item => (
                                <li key={item.id} className={`list-group-item ${item.completado ? "text-decoration-line-through" : ""}`}>{item.nombre}</li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Tareas