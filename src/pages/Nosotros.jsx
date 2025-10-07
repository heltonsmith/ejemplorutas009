import React from 'react'
import { Menu } from './partes/Menu'
import { Footer } from './partes/Footer'
import { useUser } from '../contexto/UserContext';

export const Nosotros = () => {
  const user = useUser();
  return (
    <>
        <Menu />
        <div>Nombre: {user.name} - Edad: {user.age}</div>
        <div>Contenido de nosotros</div>
        <Footer />
    </>
  )
}
