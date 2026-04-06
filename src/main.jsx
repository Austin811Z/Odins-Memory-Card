import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Container  } from './components/Container.jsx'
import './style.css'
import Header from './components/Header.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header />
    <Container/>
  </StrictMode>,
)
