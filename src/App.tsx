import { Navigate, Route, Routes } from 'react-router-dom'
import Home from "./pages/HomePage/HomePage";
import AddFood from './pages/AddFood/AddFood';

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Navigate to="/Home" />} />
        <Route path="/Home" element={<Home />} />
        <Route path="/AddFood" element={<AddFood></AddFood>} />
      </Routes>
    </>
  )
}

export default App;
