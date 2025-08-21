import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom"

const EnFamilia = ({isLoggedIn}) => {
    const navigate = useNavigate();

    useEffect(() => {
        if (!isLoggedIn) {
            navigate("/", {replace:true})
        }
    }, [isLoggedIn])

    return (
        <>
            <div className="container-fluid bg-warning p-5">
                <div className="row">
                    <div className="col text-center">
                        <h1 className="fw-bold">En Familia</h1>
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

export default EnFamilia