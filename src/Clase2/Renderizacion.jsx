import Mensaje from "./Mensaje"

const BotonCerrarSesion = () => {
    return (
        <button className="btn btn-danger">Cerrar Sesión</button>
    )
}

const BotonIniciarSesion = () => {
    return (
        <button className="btn btn-success">Iniciar Sesión</button>
    )
}

const Renderizacion = () => {
    let titulo = "Curso de React JS";
    const estaLogueado = true;
    const tareas = ["Levantarse de la Cama", "Desayunar", "Trabajar", "Estudiar", "Trabajar"]

    return (
        <div className="container">
            <div className="row">
                <div className="col">
                    <h1>Renderización</h1>
                    <h3>{titulo}</h3>
                    {estaLogueado ? <p>Esta <b>Logueado!</b></p> : ""}
                    <p>{estaLogueado ? "Esta Logueado!" : ""}</p>
                    <p><button className={`btn ${estaLogueado ? "btn-danger" : "btn-success"}`}>{estaLogueado ? "Cerrar Sesión" : "Iniciar Sesión"}</button></p>
                    <p>{estaLogueado ? <BotonCerrarSesion /> : <BotonIniciarSesion />}</p>
                    <ul>
                        {
                            tareas.map((item, index) => (
                                <li key={index}>{item}</li>
                            ))
                        }
                    </ul>
                    <Mensaje mensaje={"Hola!"} />
                    <Mensaje mensaje={"Cómo estás?"} />
                </div>
            </div>
        </div>
    )
}

export default Renderizacion