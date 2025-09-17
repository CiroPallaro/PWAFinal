import "./registro.css"

function Registro(){

    return (
        <div className="registro-container">
      <h2>Registro de Usuario</h2>
      <form className="registro-form">
        <div className="form-group">
          <label htmlFor="nombre">Nombre completo</label>
          <input type="text" id="nombre" placeholder="Tu nombre" />
        </div>

        <div className="form-group">
          <label htmlFor="email">Correo electrónico</label>
          <input type="email" id="email" placeholder="correo@ejemplo.com" />
        </div>

        <div className="form-group">
          <label htmlFor="password">Contraseña</label>
          <input type="password" id="password" placeholder="********" />
        </div>

        <div className="form-group">
          <label htmlFor="confirmarPassword">Confirmar contraseña</label>
          <input type="password" id="confirmarPassword" placeholder="********" />
        </div>

        <button type="submit">Registrarse</button>
      </form>
    </div>
    )
}

export default Registro