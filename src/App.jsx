import { useState } from "react";
import Calculator from "./Clase3/Calculator";
import Formularios from "./Clase3/Formularios";
import Renderizado from "./Clase3/Renderizado";

function App() {
  const [isLogged, setIsLogged] = useState(true);

  return (
    <>
      {/* <Calculator /> */}
      {/* <Formularios /> */}
      <Renderizado isLogged={isLogged} setIsLogged={setIsLogged} />
    </>
  )
}

export default App
