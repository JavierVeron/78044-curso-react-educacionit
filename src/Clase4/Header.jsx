import { useContext } from "react"
import Logo from "./Logo"
import NavBar from "./NavBar"
import { ThemeContext } from "../Clase5/context/ThemeContext"

const Header = () => {
    const {darkMode} = useContext(ThemeContext);

    return (
        <div className={`container my-5 ${darkMode ? "text-white bg-dark p-2" : "text-dark bg-white p-2"}`}>
            <div className="row">
                <div className="col-md-1">
                    <Logo />
                </div>
                <div className="col-md-11">
                    <NavBar />
                </div>
            </div>
        </div>
    )
}

export default Header