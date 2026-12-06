import { createRoot } from 'react-dom/client'
import App from './App'
import VistaServiu from './components/serviu/VistaServiu'
import './estilos.css'

const enServiu = window.location.pathname === '/serviu'
createRoot(document.getElementById('raiz')!).render(enServiu ? <VistaServiu /> : <App />)
