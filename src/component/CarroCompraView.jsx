

export const CarroCompraView = ({items}) => {

    return (
        <>
            <div className="my-4 w-50">
                <h3>Carrito de Compra</h3>
                <table className="table table-hover table-striped">
                    <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Precio</th>
                        <th>Cantidad</th>
                        <th>Total</th>
                        <th>Eliminar</th>
                    </tr>
                    </thead>
                    <tbody>
                    { items.map(({producto, cantidad, total}) => (
                        <tr key={producto.codigo}>
                            <td>{producto.nombre}</td>
                            <td>{producto.precio}</td>
                            <td>{cantidad}</td>
                            <td>{producto.precio * cantidad}</td>
                            <td> <button className="btn btn-danger"> X </button> </td>
                        </tr>
                      ))
                    }
                    </tbody>
                    <tfoot>
                    <tr>
                        <td colSpan="3" className="text-end fw-bold" >Total</td>
                        <td colSpan="2" className="text-end fw-bold" >540.50</td>
                    </tr>
                    </tfoot>
                </table>
            </div>
        </>
    );
}