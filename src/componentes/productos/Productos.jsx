function Productos(props){

    return (
        <section className="section">
            <h2>{props.nombre}</h2>
            <p>{props.precio}</p>
            <p>{props.stock}</p>
            <p>{props.codigo}</p>

            <div>
                <img src={props.imagen} alt={props.nombre} />
            </div>

        </section>
    )
}

export default Productos