import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { rutas } from './rutas'

import './index.css'
import { RouterProvider } from 'react-router-dom'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider 
    router={rutas}/>
  </StrictMode>,
)
