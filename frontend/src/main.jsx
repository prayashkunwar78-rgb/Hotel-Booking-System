import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import { AuthProvider } from "./contextApi/AuthContext.jsx";
import Footer2 from './components/Footer2.jsx'

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Navbar/>
        <App />
        <Footer2/>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
