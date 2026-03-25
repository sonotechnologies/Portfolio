import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import 'bootstrap/dist/css/bootstrap.min.css';
import PortfolioNavbar from './components/Navbar.jsx';
import FooterSection from './components/Footer.jsx';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
        <PortfolioNavbar/>
        <App />
        <FooterSection/>
    </BrowserRouter>
  </StrictMode>,
)
