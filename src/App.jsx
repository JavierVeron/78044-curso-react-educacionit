import { Routes, Route, useRoutes } from "react-router-dom" 
import Header from "./Clase4/Header"
import Productos from "./Clase4/Productos"
import EnFamilia from "./Clase4/EnFamilia"
import RecetasDelFuturo from "./Clase4/RecetasDelFuturo"
import Producto from "./Clase4/Producto"

function App() {
  let routes = useRoutes([
    {path:"/", element:<Productos />},
    {path:"/productos", element:<Productos />},
    {path:"/productos/:id", element:<Productos />},
    {path:"/producto/:id", element:<Productos />},
    {path:"/familia", element:<EnFamilia />},
    {path:"/recetas", element:<RecetasDelFuturo />}
  ])

  /* return (
    <>
      <Header />
      {routes}
    </>
  ) */

  return (
    <>
      <Header />
      <Routes>
        <Route path={"/"} element={<Productos />} />
        <Route path={"/productos"} element={<Productos />} />
        <Route path={"/productos/:id"} element={<Productos />} />
        <Route path={"/producto/:id"} element={<Producto />} />
        <Route path={"/familia"} element={<EnFamilia isLoggedIn={false} />} />
        <Route path={"/recetas"} element={<RecetasDelFuturo isLoggedIn={true} />} />
      </Routes>
    </>
  )   
}

export default App
