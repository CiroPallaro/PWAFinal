import "./productos.css"
import { useParams } from 'react-router-dom';
import prods from './datosProductos.jsx';



function DetalleProductos(){

    const {codigo} = useParams();

    const prod = prods.find((p) => p.codigo === codigo);

  // Si no lo encuentra
  if (!prod) {
    return <div>Producto no encontrado</div>;
  }

    return (
        <div>
            <ul className="section">
                        <li key={prod.codigo} className="producto_valores">
                            <p><strong>Nombre: </strong><br></br> {prod.nombre}</p>
                            <p><strong>Precio: </strong>{prod.precio}</p>
                            <p><strong>Stock: </strong>{prod.stock}</p>
                            <p><strong>Codigo: </strong>{prod.codigo}</p>
                        </li>
                </ul>
        </div>
    )
}

export default DetalleProductos