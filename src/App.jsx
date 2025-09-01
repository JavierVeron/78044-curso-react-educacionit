import { Routes, Route, useRoutes } from "react-router-dom" 
import Header from "./Clase4/Header"
import Productos from "./Clase4/Productos"
import EnFamilia from "./Clase4/EnFamilia"
import RecetasDelFuturo from "./Clase4/RecetasDelFuturo"
import Producto from "./Clase4/Producto"
import Layout from "./Clase5/Layout"
import WithPosts from "./Clase5/PostsList"
import ThemeProvider from "./Clase5/context/ThemeContext"
import ThemedText from "./Clase5/ThemedText"
import PostsLists2 from "./Clase5/PostsList2"

function App() {
  return (
    <>
      <ThemeProvider>      
        <Header />
        {/* <Routes>
          <Route path={"/"} element={<Productos />} />
          <Route path={"/productos"} element={<Productos />} />
          <Route path={"/productos/:id"} element={<Productos />} />
          <Route path={"/producto/:id"} element={<Producto />} />
          <Route path={"/familia"} element={<EnFamilia isLoggedIn={false} />} />
          <Route path={"/recetas"} element={<RecetasDelFuturo isLoggedIn={true} />} />
        </Routes> */}
        {/* <Layout>
          <h1>Educación IT</h1>
          <h3>Curso de React JS Developer</h3>
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Consequuntur ipsum, expedita iure exercitationem quos possimus esse quidem laborum non debitis eos vel commodi itaque hic qui, eveniet dolorem id enim.</p>
        </Layout> */}
        {/* <WithPosts /> */}
        <PostsLists2 />
        <ThemedText />
      </ThemeProvider>
    </>
  )   
}

export default App
