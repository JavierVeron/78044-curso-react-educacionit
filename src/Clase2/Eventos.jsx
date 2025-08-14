import { act, useState } from "react"

const Eventos = () => {
    const [activo, setActivo] = useState(true);
    const [mensaje, setMensaje] = useState("");
    const [compania, setCompania] = useState("");

    const desactivar = () => {
        setActivo(false)
    }

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <h2>Eventos onClick</h2>
                    <button className={`btn ${activo ? "btn-primary" : "btn-secondary"}`} onClick={desactivar}>Hacer Click</button>
                </div>
            </div>
            <div className="row">
                <div className="col">
                    <h2>Eventos onInput</h2>
                    <input type="text" className="form-control" value={mensaje} onInput={(e) => {setMensaje(e.target.value)}} />
                    <p>{mensaje}</p>
                </div>
            </div>
            <div className="row">
                <div className="col">
                    <h2>Eventos onChange</h2>
                    <p>Qué compañía de Celular tenés?</p>
                    <select className="form-control" value={compania} onChange={(e) => {setCompania(e.target.value)}}>
                        <option value="Claro">Claro</option>
                        <option value="Movistar">Movistar</option>
                        <option value="Personal">Personal</option>
                    </select>
                    <p>Compañía: <b>{compania}</b></p>
                </div>
            </div>
        </div>
    )
}

export default Eventos