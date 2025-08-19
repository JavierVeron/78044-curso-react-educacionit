import { useEffect, useState } from "react"

const Formularios = () => {
    const [email, setEmail] = useState("");
    const [emailError, setEmailError] = useState("");
    const [contrasena, setContrasena] = useState("");
    const [contrasenaError, setContrasenaError] = useState("");
    const [activo, setActivo] = useState(false);

    // Opción #1 => Botón enviar tipo "button", pasar la función con el evento onClick
    /* const validarFormulario = () => {
        if (email == "") {
            setEmailError("Error! El campo Email está vacío!");
            return false;
        } else {
            setEmailError("");
        }

        if (contrasena == "") {
            setContrasenaError("Error! El campo Contraseña está vacío!");
            return false;
        } else {
            setContrasenaError("");
        }

        console.log("Formulario Enviado!");
        document.getElementById("formLogin").submit();
    } */


    // Opción #2 => Botón enviar tipo "submit", pasar la función con el evento onClick
    // Opción #3 => Pasar la función validarFormulario en el Evento onSubmit del Formulario
    const validarFormulario = (e) => {
        e.preventDefault(); // Detener el envío del formulario

        if (email == "") {
            setEmailError("Error! El campo Email está vacío!");
            return false;
        } else {
            setEmailError("");
        }

        if (contrasena == "") {
            setContrasenaError("Error! El campo Contraseña está vacío!");
            return false;
        } else {
            setContrasenaError("");
        }

        console.log("Formulario Enviado!");
        document.getElementById("formLogin").submit();
    }

    // Opción #4 => Utilizando un efecto para la validación de formularios
    useEffect(() => {
        if ((email != "") && (contrasena != "")) {
            setActivo(true);
        } else {
            setActivo(false);
        }
    })

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col-md-6">
                    <h1>Formularios</h1>
                    <form id="formLogin" onSubmit={(e) => {validarFormulario(e)}}>
                        <div className="mb-3">
                            <label className="form-label">Email</label>
                            <input type="text" className="form-control" value={email} onChange={(e) => {setEmail(e.target.value)}} />
                            <div className="form-text text-danger">{emailError}</div>
                        </div>
                        <div className="mb-3">
                            <label className="form-label">Contraseña</label>
                            <input type="password" className="form-control" value={contrasena} onChange={(e) => {setContrasena(e.target.value)}} />
                            <div className="form-text text-danger">{contrasenaError}</div>
                        </div>
                        <button type="submit" className="btn btn-primary" disabled={!activo}>Enviar</button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Formularios