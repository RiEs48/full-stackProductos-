import {Request , Response} from 'express'
import { check,validationResult} from 'express-validator'
import Producto from '../models/Productos.model'


// para obtener los productos
export const  obternerProducto= async (req :Request, res:Response)=>{

    try {
            const producto = await Producto.findAll({
             
            attributes:{exclude:['updatedAt','createdAt']}
            })
            res.json({data:producto})
    } catch (error) {
          console.log(error)
    }

 
}

/// obtener producto por id
export const  obternerProductoPorId= async (req :Request, res:Response)=>{

    try {
           
            const {id} =req.params
            const producto = await Producto.findByPk(id)
            if (!producto) {
                return res.status(404).json({
                    error:'Producto No Encontrado'
                })
                
            }

            res.json({data:producto})

    } catch (error) {
          console.log(error)
    }

 
}


// para hacer post  
export const  crearProducto= async (req :Request, res:Response)=>{

    try {
            const producto = await Producto.create(req.body)
            res.json({data:producto})
    } catch (error) {
          console.log(error)
    }

 
}

export const actualizarProducto = async (req:Request,res:Response)=>{

       const {id} =req.params
            const producto = await Producto.findByPk(id)
            if (!producto) {
                return res.status(404).json({
                    error:'Producto No Encontrado'
                })
                
            }


            // actualizar
            await producto.update(req.body)
            //guardarlo
            await producto.save()
           


           res.json({data :producto}) 

}
export const actualizarDisponibilidad =async (req:Request,res:Response)=>{

       const {id} =req.params
            const producto = await Producto.findByPk(id)
            if (!producto) {
                return res.status(404).json({
                    error:'Producto No Encontrado'
                })
                
            }


            // actualizar disponiilidad

            producto.disponibilidad = !producto.dataValues.disponibilidad
           
            //guardarlo
            await producto.save()
           


           res.json({data :producto}) 

}
export const eliminarProducto = async(req:Request,res:Response)=>{

       const {id} =req.params
            const producto = await Producto.findByPk(id)
            if (!producto) {
                return res.status(404).json({
                    error:'Producto No Encontrado'
                })
                
            }

                await producto.destroy()
                res.json({data: 'Producto Eliminado'})   
        

}


