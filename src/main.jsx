import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { register } from 'swiper/element';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import { PrimeReactProvider } from "primereact/api";
import 'primeicons/primeicons.css';
import 'primereact/resources/themes/lara-light-blue/theme.css';
import 'primereact/resources/primereact.min.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/home/home-page';
import AccessPage from './pages/login-access/access-page';


register();

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Routes>
        <Route path='/' element={<HomePage />}/>
        <Route path='/access' element={<AccessPage />}/>
      </Routes>
    </Router>
  </StrictMode>
)

// https://paletadecores.com/paleta/3d0a49/5015bd/027fe9/00caf8/e0daf7/