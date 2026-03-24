
export const ProductoView = ({handler, codigo, nombre, descripcion, precio}) => {

    const onAddProducto = (producto) => {
        handler(producto);
    }

    return (
        <div className="card">
            <div className="card-body">
                <h5 className="card-title">{nombre}</h5>
                <p className="card-text">{descripcion}</p>
                <p className="card-text">S/{precio}</p>
                <button className="btn btn-primary" onClick={ () => onAddProducto({codigo, nombre, descripcion, precio}) } >Agregar</button>
            </div>
        </div>
    );
}