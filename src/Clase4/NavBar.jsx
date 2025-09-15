import { useContext } from "react";
import { Link } from "react-router-dom"
import { ThemeContext } from "../Clase5/context/ThemeContext";
import { useSelector } from "react-redux";

const NavBar = () => {
    const {darkMode, darkModeToggle} = useContext(ThemeContext);
    const total = useSelector((state) => state.total);

    return (
        <>
        <div>
            <ul className="nav">
                <li className="nav-item">
                    <Link className={`nav-link ${darkMode ? "text-white" : "text-dark"}`} to={"/productos"}>Productos</Link>
                </li>
                <li className="nav-item">
                    <Link className={`nav-link ${darkMode ? "text-white" : "text-dark"}`} to={"/productos/hamburguesas"}>Hamburguesas</Link>
                </li>
                <li className="nav-item">
                    <Link className={`nav-link ${darkMode ? "text-white" : "text-dark"}`} to={"/productos/sandwiches-de-pollo"}>Sandwiches de Pollo</Link>
                </li>
                <li className="nav-item">
                    <Link className={`nav-link ${darkMode ? "text-white" : "text-dark"}`} to={"/familia"}>En Familia</Link>
                </li>
                <li className="nav-item">
                    <Link className={`nav-link ${darkMode ? "text-white" : "text-dark"}`} to={"/recetas"}>Recetas del Futuro</Link>
                </li>
                <li className="nav-item">
                    <Link className={`nav-link ${darkMode ? "text-white" : "text-dark"}`} to={"/carrito"}>Carrito <span className="badge text-bg-warning">{total}</span></Link>
                </li>
                <li className="nav-item">
                    <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" role="switch" checked={darkMode} onChange={darkModeToggle} />
                        <label className="form-check-label"> Modo Oscuro</label>
                    </div>
                </li>
            </ul>
        </div>
        </>
    )
}

export default NavBar