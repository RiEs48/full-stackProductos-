import { Link, useLoaderData, type ActionFunctionArgs } from "react-router-dom"
import { actualizarProductoDisponibilidad, obtenerProductos } from "../Services/ProductosServicios"
import DetallesProducto from "../components/DetallesProducto";
import type { Producto } from "../types";


export async function loader() {
 const productos = await obtenerProductos()
 
  return productos
}
export async function action({request}:ActionFunctionArgs) {
  const data = Object.fromEntries(await request.formData())
   await actualizarProductoDisponibilidad(+data.id)
  return{}
}

export default function Productos() {


  const productosdeLoader = useLoaderData() as Producto[];


  return (
    <>
      <div className="flex justify-between">
        <h2 className="text-4xl font-black text-slate-500">Productos</h2>

        <Link
          to="productos/nuevo"
          className="rounded-lg bg-indigo-600 p-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-500"
        >
          Agregar Producto
        </Link>
      </div>
      <div className="p-2">
        <table className="w-full mt-5 table-auto">
          <thead className="bg-slate-800 text-white">
            <tr>
              <th className="p-2">Producto</th>
              <th className="p-2">Precio</th>
              <th className="p-2">Disponibilidad</th>
              <th className="p-2">Acciones</th>
            </tr>
          </thead>
          <tbody>
       {
        productosdeLoader.map(producto =>(
          <DetallesProducto 
          key={producto.id}
          producto={producto}
          />
        ))
       }

          </tbody>
        </table>
      </div>
    </>
  )
}

