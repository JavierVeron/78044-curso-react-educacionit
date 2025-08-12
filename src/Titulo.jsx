function Titulo(props) {
    //console.log(props);

    return (
        <div className="container my-5">
            <div className="row">
                <div className="col text-center">
                    <h1 className="colorAzul fw-bold fs-1">{props.nombre}</h1>
                </div>
            </div>
        </div>
    )
}

export default Titulo