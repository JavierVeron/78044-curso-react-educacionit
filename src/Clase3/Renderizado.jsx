import { useState } from "react"

const Renderizado = ({isLogged, setIsLogged}) => {
    let mostrar;

    /* if (isLogged) {
        mostrar = "Logueado"
    } else {
        mostrar = "";
    } */

    const logIn = () => {        
        setIsLogged(true);
    }

    const logOut = () => {
        setIsLogged(false);
    }

    const itemsMenu = ["Inicio", "Quiénes Somos", "Servicios", "Contacto", "Contacto"]

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col">
                    <ul className="nav justify-content-center">
                        <li className="nav-item">
                            <a className="nav-link" aria-current="page" href="#">Inicio</a>
                        </li>
                        <li className="nav-item">
                            <a className="nav-link" href="#">Servicios</a>
                        </li>
                        <li className="nav-item">
                            {/* <a className="nav-link text-dark fw-bold" href="#">{mostrar}</a> */}
                            {/* <a className="nav-link text-dark fw-bold" href="#">{isLogged ? "Cerrar Sesión" : "Iniciar Sesión"}</a> */}
                            {/* {isLogged ? <a className="nav-link text-dark fw-bold" href="#">Cerrar Sesión</a> : "Iniciar Sesión"} */}
                            {/* {isLogged && <a className="nav-link text-dark fw-bold" href="#">Cerrar Sesión</a>} */}
                            <a className={`text-white fw-bold btn ${isLogged ? "btn-danger" : "btn-success"}`} onClick={() => {isLogged ? logOut() : logIn()}}>{isLogged ? "Cerrar Sesión" : "Iniciar Sesión"}</a>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="row my-3">
                <div className="col">
                    <ul className="nav justify-content-center">
                        {
                            itemsMenu.map((item, index) => (
                                <li key={index} className="nav-item">
                                    <a className="nav-link" href="#">{item}</a>
                                </li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Renderizado