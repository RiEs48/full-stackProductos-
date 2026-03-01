import { number, parse, pipe, safeParse, string, transform } from 'valibot';


import { DrafProductoEsquema,ProductoEsquema, ProductosEsquema, type Producto } from "../types"
import axios from "axios";
import { toBoolean } from '../helpers';

type ProductoData ={
    [k: string]: FormDataEntryValue;
}

export async function agregarProducto(data:ProductoData) {
   try {
    const resultado = safeParse(DrafProductoEsquema,{
        name:data.name,
        precio:+data.precio
    })
    if (resultado.success) {
        const url =`${import.meta.env.VITE_API_URL}/api/productos`
          await axios.post(url,{
            name:resultado.output.name,
            precio:resultado.output.precio
         })
        

        
    }else{
        throw new Error ('Datos No validos')
    }
   } catch (error) {
    console.log(error)
   }
}
export async function obtenerProductos() {
  try {
      const url =`${import.meta.env.VITE_API_URL}/api/productos`
      const {data} = await axios(url)
      const resultado = safeParse(ProductosEsquema,data.data)
  

      if(resultado.success){
        return resultado.output
      }else{
        throw new Error('HUBO un error')
      }


  } catch (error) {
    console.log(error)
  }
  
}

//obtener productos por id
export async function obtenerProductosPorId(id: Producto['id']) {
  try {
      const url =`${import.meta.env.VITE_API_URL}/api/productos/${id}`
      const {data} = await axios(url)
      const resultado = safeParse(ProductoEsquema,data.data)
  

      if(resultado.success){
        return resultado.output
      }else{
        throw new Error('HUBO un error')
      }


  } catch (error) {
    console.log(error)
  }
  
}

export async function actualizarProducto(data:ProductoData,id:Producto['id']) {
  try {

        const NumberSchema = pipe(string(), transform(Number), number());
      
        const resultado = safeParse(ProductoEsquema, {
            id,
            name: data.name,
            precio: parse(NumberSchema, data.precio),
            disponibilidad: toBoolean(data.disponibilidad.toString())
        })
          if (resultado.success) {
             const url =`${import.meta.env.VITE_API_URL}/api/productos/${id}`
             await axios.put(url,resultado.output)
          }

        
  } catch (error) {
    console.log(error)
  }
}

export async function eliminarProducto(id: Producto['id']) {
  try {
      const url =`${import.meta.env.VITE_API_URL}/api/productos/${id}`
      await axios.delete(url)
    
  } catch (error) {
    console.log(error)
  }
  
}
export async function actualizarProductoDisponibilidad(id:Producto['id']) {
  try {
       const url =`${import.meta.env.VITE_API_URL}/api/productos/${id}`
      await axios.patch(url)

  } catch (error) {
    console.log(error)
  }
  
}