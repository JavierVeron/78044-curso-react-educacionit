import { useState } from "react";

const Estados = () => {
    //let contador = 0;
    const [contador, setContador] = useState(1);
    const [nombre, setNombre] = useState("Maxi Mosquera");

    const incrementar = () => {
        /* contador++;
        console.log(contador);

        return contador; */
        setContador(contador + 1);
    }

    const decrementar = () => {
        /* contador--;
        console.log(contador);

        return contador; */
        setContador(contador - 1);
    }

    return (
        <div className="container">
            <div className="row">
                <div className="col">
                    <h1>Estados</h1>
                    <p>Contador: {contador}<b></b></p>
                    <div className="btn-group" role="group">
                        <button type="button" className="btn btn-primary" onClick={decrementar}>-</button>
                        <button type="button" className="btn btn-primary">{contador}</button>
                        <button type="button" className="btn btn-primary" onClick={incrementar}>+</button>
                    </div>
                    <p>Nombre: <b>{nombre}</b></p>
                    <p><input type="text" className="form-control" value={nombre} onChange={(e) => {setNombre(e.target.value)}} /></p>
                </div>
            </div>
        </div>
    )
}

export default Estados