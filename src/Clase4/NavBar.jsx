import { Link } from "react-router-dom"

const NavBar = () => {
    return (
        <ul className="nav">
            <li className="nav-item">
                <Link className="nav-link text-dark" to={"/productos"}>Productos</Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link text-dark" to={"/productos/hamburguesas"}>Hamburguesas</Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link text-dark" to={"/productos/sandwiches-de-pollo"}>Sandwiches de Pollo</Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link text-dark" to={"/familia"}>En Familia</Link>
            </li>
            <li className="nav-item">
                <Link className="nav-link text-dark" to={"/recetas"}>Recetas del Futuro</Link>
            </li>
        </ul>
    )
}

export default NavBar