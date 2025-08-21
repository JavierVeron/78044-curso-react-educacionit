import { Link, Navigate } from "react-router-dom"

const RecetasDelFuturo = ({isLoggedIn}) => {
    if (!isLoggedIn) {
        return (
            <Navigate to={"/"} />
        )
    }

    return (
        <>
            <div className="container-fluid bg-warning p-5">
                <div className="row">
                    <div className="col text-center">
                        <h1 className="fw-bold">Recetas del Futuro</h1>
                    </div>
                </div>
            </div>
            <div className="container p-5">
                <div className="row">
                    <div className="col text-center">
                        <Link to={"/"} className="btn btn-warning fw-bold">Volver a la Página Principal</Link>
                    </div>
                </div>
            </div>
        </>
    )
}

export default RecetasDelFuturo