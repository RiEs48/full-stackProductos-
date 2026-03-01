import { Router } from "express"
import { actualizarDisponibilidad, actualizarProducto, crearProducto, eliminarProducto, obternerProducto, obternerProductoPorId } from "./handlers/producto"
import { body,param} from "express-validator"
import { handleInputErrors } from "./middleware"

const router= Router()
// metodo get para listar
router.get('/', obternerProducto)
//routin dinamico de EXPRESS
router.get('/:id', 
    
    param('id').isInt().withMessage('ID no valido'),
    handleInputErrors,
    obternerProductoPorId)


//metodo post con la validacion de exprress
router.post('/',
        body('name').notEmpty().withMessage('El nombre del Producto no puede ir Vacio'),
        body('precio')
        .isNumeric().withMessage('Valor no Valido') 
        .notEmpty().withMessage('El precio del Producto no puede ir Vacio')
        .custom(value => value > 0).withMessage('El precio no es Valido'),
        handleInputErrors,

    
    crearProducto

)


router.put('/:id',
    param('id').isInt().withMessage('ID no valido'),  
     body('name').notEmpty().withMessage('El nombre del Producto no puede ir Vacio'),
        body('precio')
        .isNumeric().withMessage('Valor no Valido') 
        .notEmpty().withMessage('El precio del Producto no puede ir Vacio')
        .custom(value => value > 0).withMessage('El precio no es Valido'),
        body('disponibilidad').isBoolean().withMessage('Valor para Disponibilidad no valido'),
        handleInputErrors,
    
    actualizarProducto)
//actualiuza disponibilidad
router.patch('/:id', 
        param('id').isInt().withMessage('ID no valido'),
    handleInputErrors,
    actualizarDisponibilidad)

// eliminar
router.delete('/:id',
    param('id').isInt().withMessage('ID no valido'),
      handleInputErrors,
      eliminarProducto

)


export default router
