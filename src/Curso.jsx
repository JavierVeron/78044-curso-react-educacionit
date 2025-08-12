const Curso = ({name, content, price, rating}) => {
    const estilosCSS = {paddingTop:"20px", paddingBottom:"20px"};

    return (
        <div className="container my-5 colorCurso p-5">
            <div className="row">
                <div className="col">
                    <h3 className="fw-bold"><span className="colorVerde">Curso de</span><br />{name}</h3>
                    <p style={estilosCSS}>{content}</p>
                    <p>Precio: <b style={{color:"#bdeb08"}}>${(price * 1.1).toFixed(2)} pesos</b></p>
                    <p>Rating: <b style={{color:"#bdeb08"}}>{rating}</b></p>
                </div>
            </div>
        </div>
    )
}

export default Curso