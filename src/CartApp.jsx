
import {CatalogoProducView} from "./component/CatalogoProducView.jsx";
import {CarroCompraView} from "./component/CarroCompraView.jsx";
import {useState} from "react";

const initialCartItem = [
    /*
    {
        producto: {
            codigo: 'COD005',
            nombre: 'PC GAMER',
            descripcion: 'PC gamer de la marca HG HALION',
            precio: 3035.50
        },
        cantidad: 2,
        total: 0
    }
    */
]

export const CartApp = () => {

    const [cartItems, setCartItems] = useState(initialCartItem);

    const agregarCarritoCompra = (producto) => {
        setCartItems(
            [
                ...cartItems,
                {
                    producto,
                    cantidad: 1,
                    total: producto.precio * 1
                }
            ]
        )
    }

    return (
        <>
            <div className="container">
                <h3>Cart App</h3>
                <CatalogoProducView handler={agregarCarritoCompra} />
            </div>
            <CarroCompraView items={cartItems} />
        </>
    );
}