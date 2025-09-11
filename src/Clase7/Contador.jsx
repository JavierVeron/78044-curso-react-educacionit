import { useState } from "react";
import { createStore } from "redux"

const counterReducer = (state=0, action) => {
    switch(action.type) {
        case "INCREMENTAR":
            return (state + 1);
        case "DECREMENTAR":
            return (state - 1);
        case "REINICIAR":
            return 0;
        default:
            return state;
    }
}

const store = createStore(counterReducer);

const Contador = () => {
    const [contador, setContador] = useState(store.getState());

    const incrementar = () => {        
        store.dispatch({type:"INCREMENTAR"});
    }

    const decrementar = () => {
        store.dispatch({type:"DECREMENTAR"});
    }

    const reiniciar = () => {
        store.dispatch({type:"REINICIAR"});
    }

    store.subscribe(() => {
        //console.log(store.getState());
        setContador(store.getState());
    })

    return (
        <div className="container">
            <div className="row">
                <div className="col">
                    <h1>Redux</h1>
                    <p>Contador: {contador}<b></b></p>
                    <div className="btn-group" role="group">
                        <button type="button" className="btn btn-primary" onClick={decrementar}>-</button>
                        <button type="button" className="btn btn-primary">{contador}</button>
                        <button type="button" className="btn btn-primary" onClick={incrementar}>+</button>
                        <button type="button" className="btn btn-danger" onClick={reiniciar}>Reiniciar</button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contador