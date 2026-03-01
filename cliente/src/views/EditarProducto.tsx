
import { Link,Form, useActionData, type ActionFunctionArgs,redirect, type LoaderFunctionArgs, useLoaderData} from 'react-router-dom'
import MensajeError from '../components/MensajeError'
import { actualizarProducto, obtenerProductosPorId } from '../Services/ProductosServicios'
import type { Producto } from '../types'
import FormularioProducto from '../components/FormularioProducto'

export async function loader({params}:LoaderFunctionArgs) {
    if(params.id !== undefined){

      const producto = await obtenerProductosPorId(+params.id)
      if (!producto) {
        return redirect('/')       
      }
      
        return producto
    }
  
}


export async function action({request,params}:ActionFunctionArgs) {
  const data = Object.fromEntries(await request.formData())
  //validacion en cliente
   let error = ''

   if (Object.values(data).includes('')) {
    error ='Todos los Campos Son obligatorios'
    
   }

 if (error.length) {
   return error
 }

 if (params.id !== undefined) {
    
     await actualizarProducto(data,+params.id)
       return redirect('/')
 }





  
}
const disponibilidadOptions = [
   { name: 'Disponible', value: true},
   { name: 'No Disponible', value: false}
]

export default function EditarProducto() {

const producto = useLoaderData() as Producto
  const error = useActionData() as string;

  

  return (
    <>
      <div className="flex justify-between">
        <h2 className="text-4xl font-black text-slate-500">
          Editar Producto
        </h2>

        <Link
          to="/"
          className="rounded-lg bg-indigo-600 p-3 text-sm font-bold text-white shadow-sm hover:bg-indigo-500"
        >
          Volver A Productos
        </Link>
      </div>
      {error && <MensajeError>{error}</MensajeError> }

      <Form className="mt-10"
      method='POST'>
        <FormularioProducto 
        producto={producto}
        />

        
    <div className="mb-4">
        <label
            className="text-gray-800"
            htmlFor="disponibilidad"
        >Disponibilidad:</label>
        <select 
            id="disponibilidad"
            className="mt-2 block w-full p-3 bg-gray-50"
            name="disponibilidad"
            defaultValue={producto?.disponibilidad.toString()}
        >
            {disponibilidadOptions.map(option => (
              <option key={option.name} value={option.value.toString()}>{option.name}</option>
            ))}
        </select>
    </div>

        <input
          type="submit"
          className="mt-5 w-full bg-indigo-600 p-2 text-white font-bold text-lg cursor-pointer rounded"
          value="Guardar Cambios"
        />
      </Form>
    </>
  );
}
