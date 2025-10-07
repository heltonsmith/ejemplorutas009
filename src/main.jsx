import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Home } from './pages/Home.jsx'
import { Nosotros } from './pages/Nosotros.jsx'
import { UserProvider } from './contexto/UserContext.jsx'

createRoot(document.getElementById('root')).render(
    <UserProvider>
      <BrowserRouter>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/nosotros' element={<Nosotros />} />
          </Routes>
      </BrowserRouter>
    </UserProvider>
)
