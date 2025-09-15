import { BrowserRouter, Routes, Route } from "react-router-dom" 
import Header from "./Clase4/Header"
import Productos from "./Clase4/Productos"
import EnFamilia from "./Clase4/EnFamilia"
import RecetasDelFuturo from "./Clase4/RecetasDelFuturo"
import Producto from "./Clase4/Producto"
import ThemeProvider from "./Clase5/context/ThemeContext"
import Carrito from "./Clase8/Carrito"

function App() {
  return (
    <>
      <BrowserRouter>
        <ThemeProvider>      
          <Header />
          <Routes>
            <Route path={"/"} element={<Productos />} />
            <Route path={"/productos"} element={<Productos />} />
            <Route path={"/productos/:id"} element={<Productos />} />
            <Route path={"/producto/:id"} element={<Producto />} />
            <Route path={"/familia"} element={<EnFamilia isLoggedIn={false} />} />
            <Route path={"/recetas"} element={<RecetasDelFuturo isLoggedIn={true} />} />
            <Route path={"/carrito"} element={<Carrito />} />
          </Routes>
        </ThemeProvider>
      </BrowserRouter>
    </>
  )   
}

export default App
