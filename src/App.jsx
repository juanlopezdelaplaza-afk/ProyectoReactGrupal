import './App.css'
import SeccionGaleriaCards from './components/SeccionGaleriaCards'
import PostDetallado from './pages/PostDetallado';
import { BrowserRouter, Routes, Route } from "react-router-dom";
function App() {

  
  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SeccionGaleriaCards />} />
        <Route path="/PostDetallado" element={<PostDetallado />} />
      </Routes>
    </BrowserRouter> 
    </>
  )
}

export default App