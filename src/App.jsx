import { useState } from "react";
import CiclosDeVida from "./Clase2/CiclosDeVida";
import Estados from "./Clase2/Estados";
import Eventos from "./Clase2/Eventos";
import Layout from "./Clase2/Layout";
import Renderizacion from "./Clase2/Renderizacion";

function App() {
  const [visible, setVisible] = useState(true);

  const desmontar = () => {
    setVisible(false);
  }

  return (
    <>
      {/* <Renderizacion /> */}
      {/* <Layout colorFuente={"text-white"}>
        <h1>Educación IT</h1>
        <h3>Curso de React JS</h3>
        <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Modi repudiandae, temporibus unde animi distinctio dolorem? Excepturi totam repellat blanditiis quia maxime quisquam fuga fugit mollitia consequuntur ducimus. Temporibus, repellendus nemo.</p>
      </Layout> */}
      {/* <Estados /> */}
      {/* <Eventos /> */}
      {visible ? <CiclosDeVida mensaje={"HOLA! COMO ESTAS!"} /> : ""}
      <button className="btn btn-primary" onClick={desmontar}>Desmontar</button>
    </>
  )
}

export default App
