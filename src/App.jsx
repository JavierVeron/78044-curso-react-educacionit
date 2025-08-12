import hamburguesa from "/images/hamburguesa.png";
import hamburguesaConQueso from "./assets/hamburguesa-con-queso.png";
import Titulo from './Titulo';
import Curso from './Curso';

function App() {
  let nombreCurso = "React.JS Developer";
  let contenidoCurso = "Domina la librería JavaScript más demandada en la industria para el desarrollo front end y construye un proyecto con las mejores prácticas del mercado laboral.";
  let precioCurso = 250000;

  return (
    <div className="container my-5">
      <div className="row">
        <div className="col">
          <Titulo nombre={"Educación IT"} />
          <Curso name={nombreCurso} content={contenidoCurso} price={precioCurso} rating={4.64} />
          <div>
            <img src={hamburguesa} alt="Hamburguesa" width={200} />
            <img src={hamburguesaConQueso} alt="Hamburguesa con Queso" width={200} />
            <img src={"/images/mcfiesta.png"} alt="McFiesta" width={200} />
            <img src={"https://api-middleware-mcd.mcdonaldscupones.com/media/image/product$krXm2g5T/200/200/original?country=ar"} alt="Doble Carne Doble Queso" width={200} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
