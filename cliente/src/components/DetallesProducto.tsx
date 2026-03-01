import { useNavigate,Form, type ActionFunctionArgs,redirect, useFetcher } from "react-router-dom"
import { formatMoneda } from "../helpers"
import type { Producto } from "../types"
import { eliminarProducto } from "../Services/ProductosServicios"


type DetallesProductoProps={
    producto: Producto
}

export async function action({params}:ActionFunctionArgs) {

    if (params.id !== undefined) {
     await   eliminarProducto(+params.id)
        
        return redirect('/')
    }

}



export default function DetallesProducto({producto}:DetallesProductoProps) {
    const fetcher = useFetcher()
    const navegacion = useNavigate()

    const disponibilidad = producto.disponibilidad


  return (
       <tr className="border-b ">
        <td className="p-3 text-lg text-gray-800">
            {producto.name}

        </td>
        <td className="p-3 text-lg text-gray-800">
            { formatMoneda(producto.precio)}

        </td>
        <td className="p-3 text-lg text-gray-800">

            <fetcher.Form method="POST">
                    <button 
                    type="submit"
                    name="id"
                    value={producto.id}
                    className={`${disponibilidad ? 'text-white bg-green-700':'text-white bg-red-800'} rounded-lg p-2 text-xs uppercase font-bold w-full border border-black hover:cursor-pointer`}
                    >
                                { disponibilidad ? 'Disponible':'No Disponible'}
                    </button>


            </fetcher.Form>
       
   
        </td>
        <td className="p-3 text-lg text-gray-800 ">
            <div className="flex gap-2 items-center">
                <button 
                onClick={()=>navegacion(`/productos/${producto.id}/editar` )}
                className=" p-2 rounded-lg bg-orange-600 w-full text-white uppercase font-bold text-xs text-center" 
                >Editar</button>
                <Form 
                className="w-full"
                method="POST"
                action={`productos/${producto.id}/eliminar`}
                onSubmit={(e)=>{
                    if (!confirm('¿Eliminar?')) {
                        e.preventDefault();
                        
                    }
                }}
                >
                    <input type="submit"
                    value='Eliminar'
                    className=" p-2 rounded-lg bg-red-600 w-full text-white uppercase font-bold text-xs text-center"  />
                </Form>
            </div>
           
        </td>
    </tr> 
  )
}
