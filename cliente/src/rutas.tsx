import { createBrowserRouter} from'react-router-dom'

import Productos,{loader as productosLoader,action as actualizarDisponibilidadAction} from './views/Productos'
import NuevoProducto,{action as nuevoProductoAction} from './views/NuevoProducto'
import Layout from './layouts/Layout'
import EditarProducto,{loader as editarProductoLoader, action as editarProductoAction} from './views/EditarProducto'
import { action as borrarProductoAction } from './components/DetallesProducto'




export const rutas = createBrowserRouter([
    // 
    {
        path:'/',
        element: <Layout />,
        children:[
            {
                index:true,
                element: <Productos />,
                loader: productosLoader,
                action:actualizarDisponibilidadAction
            },
            {
                path:'productos/nuevo',
                element: <NuevoProducto />,
                action:nuevoProductoAction
            },
            {
                path:'productos/:id/editar',
                element: <EditarProducto />,
                loader:editarProductoLoader,
                action:editarProductoAction
            },
               {
                path:'productos/:id/eliminar',
               action:borrarProductoAction
            }
        ]
    }
    //
])