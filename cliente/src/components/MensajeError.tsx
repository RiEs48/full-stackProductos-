import  { type PropsWithChildren } from 'react'

export default function MensajeError({children}:PropsWithChildren) {
  return (
    <div className='text-center my-4 bg-red-700 text-black uppercase font-bold p-3'>{children}</div>
  )
}
