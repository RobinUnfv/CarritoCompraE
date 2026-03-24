import {useEffect, useState} from "react";
import { getProductos } from "../service/productoService";
import {ProductoView} from "./ProductoView.jsx";

export const CatalogoProducView = ({handler}) => {
    const [productos, setProductos] = useState([]);

    useEffect(() => {
        setProductos(getProductos());
    },[]);

    return (
       <>
         <div className="row">
             { productos.map(({codigo, nombre, descripcion, precio}) => (
                 <div className="col-4 my-2" key={codigo}>
                     <ProductoView handler={handler} codigo={codigo} nombre={nombre} descripcion={descripcion} precio={precio} />
                 </div>
             )) }
         </div>
       </>
    );

}