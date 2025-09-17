import "./productos.css"
import prods from './datosProductos.jsx';
import { Link } from 'react-router-dom'

function ListaProductos(){

    return (
        <div className="prod_titulo">
            <ul className="section">
                    {prods.map((prod) => (
                        <li key={prod.codigo} className="producto_valores">
                            <h2>{prod.nombre}</h2>
                                <img src={prod.imagen} alt={prod.nombre} /> <br></br>
                            <Link to={`/DetalleProductos/${prod.codigo}`}>Ver Detalle</Link>
                        </li>
                    ))}
                </ul>
        </div>
    )
}

export default ListaProductos