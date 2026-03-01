import { array, boolean, number, object, string, type InferOutput } from "valibot";


export  const DrafProductoEsquema = object({
    name:string(),
    precio:number()
})

export const ProductoEsquema = object({
    id:number(),
    name:string(),
    precio:number(),
    disponibilidad:boolean()
})
export const ProductosEsquema =array(ProductoEsquema)
export type Producto = InferOutput<typeof ProductoEsquema>