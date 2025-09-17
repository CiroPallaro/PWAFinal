import { BrowserRouter as Router, Route, Routes} from 'react-router-dom'
import './App.css'
import Header from './componentes/header/Header'
import Menu from './componentes/menu/Menu'
import Footer from './componentes/footer/Footer'
import ListaProductos from './componentes/productos/ListaProductos'
import DetalleProductos from './componentes/productos/DetalleProductos'
import Registro from './componentes/registro/Registro'
import Login from './componentes/login/Login'


function App() {

  return (
    <Router>
    
    
      <Header />
      <div className='container'>
      <Menu />
      <main>

      <Routes>
        <Route path="/" element={<ListaProductos />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/DetalleProductos/:codigo" element={<DetalleProductos />} />
      </Routes>

      </main>
      <Footer />
    </div>
    
    </Router>
  )
}

export default App
